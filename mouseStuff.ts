let scrollReversed = true

browserEvents.onWheel((dx, dy) => {
    if (browserEvents.mouseX() < 16) { // scrolling instrument list
        iListScroll += dy * (scrollReversed ? -1 : 1)

        if (iListScroll + (currentSong.instruments.length + 1) * 11 + 4 < screen.height) iListScroll = screen.height - (currentSong.instruments.length + 1) * 11 - 4
        if (iListScroll > 0) iListScroll = 0

    } else { // scrolling notes
        const pastScrollX = mScrollX

        mScrollX += dx * (scrollReversed ? 1 : -1)
        if (mScrollX < 0) mScrollX = 0
        if (mScrollX + (160 - 17) > currentSong.length) mScrollX = (currentSong.length - (160 - 17) > 0) ? currentSong.length - (160 - 17) : 0
        
        selX += pastScrollX - mScrollX
    }
})

let clickNote: note
let curInst = 0

browserEvents.MouseRight.onEvent(browserEvents.MouseButtonEvent.Pressed, (x, y) => {
    if (hoverInst == -2) {
        currentSong.instruments.push(new instrument(WaveType.sine, 500, 10, 50, 75, 10, { startFrequency: 20, endFrequency: 20, startMult: 5, endMult: 0 }, { startFrequency: 20, endFrequency: 20, startMult: 3, endMult: 0 }))
        hoverInst = currentSong.instruments.length - 1
    }
    openInstEditor()
})

browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Pressed, (x, y) => {
    // Menu stuff
    if (hoverInst >= 0) curInst = hoverInst
    else if (hoverInst == -2) {
        currentSong.instruments.push(new instrument(WaveType.sine, 500, 10, 50, 75, 10, { startFrequency: 20, endFrequency: 20, startMult: 5, endMult: 0 }, { startFrequency: 20, endFrequency: 20, startMult: 3, endMult: 0 }))
        hoverInst = currentSong.instruments.length - 1
        openInstEditor()
    }

    if (input.thingys.length) {
        let selected = false
        for (let i of input.thingys) {
            if (x > i.x && x < i.x + i.w && y > i.y && y < i.y + i.h) {
                i.isSelected = true
                input.selectedInput = i
                selected = true
                break
            } else {
                if (parseInt(i.text) > i.max) i.text = i.max.toString()
                i.isSelected = false
            }
        }
        if (!selected) input.selectedInput = undefined
    }

    // Note stuff
    x = x | 0
    y = y | 0

    if (selectorState && x > 16 && y < 97) { // selector
        if (!selected) {
            selX = x
            selY = y
            selW = 1
            selH = 1
            selected = 1
        } else if (selected) {
            if (x >= selX && x < selX + selW && y >= selY && y < selY + selH) {
                selected = 3
                dragX = x
                dragY = y
            } else {
                selX = x
                selY = y
                selW = 1
                selH = 1
                selected = 1
            }
        }
    } else if (editingInstr == -1 && !clickNote && x > 16 && y < 97) { // placing notes
        for (let note of currentSong.tracks[editingTrack].notes) { // check if deleting a note
            if (note.instrument.id == curInst && note.beat == x - 17 + mScrollX && note.sNote == Math.constrain(96 - y, 0, 96)) {
                note.destroy()
                return
            }
        }
        clickNote = new note(currentSong.tracks[editingTrack], currentSong.instruments[curInst], x - 17 + mScrollX, Math.constrain(96 - y, 0, 96), Math.constrain(96 - y, 0, 96), music.lookupFrequency(96 - y), music.lookupFrequency(96 - y), 1)
        playSound(0, clickNote.load())
    }

    if (x > 149 && x < 157 && y > 109 && y < 117) { // selector icon click check
        selectorState = (selectorState + 1) % 3
        if (!selectorState) {
            selX = 0
            selY = 0
            selW = 0
            selH = 0
            selected = 0
            dragX = 0
            dragY = 0
        }
    }
})

browserEvents.MouseLeft.onEvent(browserEvents.MouseButtonEvent.Released, (x, y) => {
    if (clickNote) {
        //clickNote.insert()
        clickNote = undefined
    }

    if (selected == 1) {
        selected = 2
        for (let t of currentSong.tracks) { // deselect all notes first
            for (let n of t.notes) {
                n.selected = false
            }
        }
        // select notes
        if (selectorState == 1) { // selected inst notes
            for (let n of currentSong.tracks[editingTrack].notes) {
                if (n.instrument.id == curInst 
                    && n.beat >= selX - 17 + mScrollX 
                    && n.beat < selX - 17 + selW + mScrollX 
                    && n.sNote <= 96 - selY 
                    && n.sNote > 96 - selY - selH
                    ) {

                    n.selected = true
                }
            }

        } else if (selectorState == 2) { // all notes
            for (let n of currentSong.tracks[editingTrack].notes) {
                if (n.beat >= selX - 17 + mScrollX && n.beat < selX - 17 + selW + mScrollX) {
                    n.selected = true
                }
            }
        }
    }

    if (selW <= 1 && selH <= 1) {
        selected = 0
        selW = 0
        selH = 0
    }
    if (selected == 3) {
        selected = 2
    }

    if (editingInstr != -1) { // LFO tab
        if (lfoMenuOpen) {
            if (x > 74 && x < 94 && y > 66 && y < 77) {
                input.clear()
                createInstEditorInputs()
                lfoMenuOpen = false
            }
        } else {
            if (x > 74 && x < 94 && y > 109) {
                input.clear()
                createInstEditorLFOInputs()
                lfoMenuOpen = true
            }
        }
    }
})

browserEvents.onMouseMove((x, y) => {
    x = x | 0
    y = y | 0

    if (selectorState && x > 16 && y < 97) { // selector

        if (selected == 1) {
            selW = x - selX + 1
            selH = y - selY + 1
            
        } else if (selected == 3) {
            selX += x - dragX
            if (isShiftHeld) {
                selY += y - dragY
            }
            if (selectorState == 1) {
                for (let n of currentSong.tracks[editingTrack].notes) {
                    if (n.selected) {
                        n.beat += x - dragX
                        if (isShiftHeld) {
                            n.sNote -= y - dragY
                            n.eNote -= y - dragY
                            n.sHz = music.lookupFrequency(n.sNote)
                            n.eHz = music.lookupFrequency(n.eNote)
                        }
                    }
                }
                currentSong.tracks[editingTrack].sort()
            } else {
                for (let n of currentSong.tracks[editingTrack].notes) {
                    if (n.selected) {
                        n.beat += x - dragX
                        if (isShiftHeld) {
                            n.sNote -= y - dragY
                            n.eNote -= y - dragY
                            n.sHz = music.lookupFrequency(n.sNote)
                            n.eHz = music.lookupFrequency(n.eNote)
                        }
                    }
                }
                currentSong.tracks[editingTrack].sort()
            }

            dragX = x
            dragY = y
        }

    } else if (clickNote) {
        if ((x - 17) - (clickNote.beat - mScrollX) <= 0 && (clickNote.sNote - 23 != y)) {
            clickNote.sNote = Math.constrain(119 - y - 23, 0, 96)
            clickNote.steps = (x - mScrollX - 17) - (clickNote.beat - mScrollX) + 1
            clickNote.length = noteLength * clickNote.steps
        } else { // note length drag
            clickNote.steps = (x - 17) - (clickNote.beat - mScrollX) + 1
            clickNote.length = noteLength * clickNote.steps
            if (clickNote.length <= 0) {
                clickNote = undefined
                return
            }
            if (isShiftHeld) {
                clickNote.eNote = Math.constrain(119 - y - 23, 0, 96)
                clickNote.eHz = music.lookupFrequency(Math.constrain(119 - y - 23, 0, 96))
            } else {
                clickNote.eNote = clickNote.sNote
                clickNote.eHz = clickNote.sHz
            }
        }
    }
})

let copyNotes: note[] = []
let copyX = 0
let copyY = 0
let copyW = 0
let copyH = 0
let copyScroll = 0
function copy() {
    if (selected > 1) {
        copyNotes = []
        copyX = selX
        copyY = selY
        copyW = selW
        copyH = selH
        copyScroll = mScrollX

        for (let n of currentSong.tracks[editingTrack].notes) {
            if (n.selected) {
                copyNotes.push(n.copy())
            }
        }
        
    }
}

function paste() {
    if (copyNotes.length) {
        for (let n of currentSong.tracks[editingTrack].notes) { // deselect all notes first
            n.selected = false
        }
        for (let note of copyNotes) {
            let n = note.copy()
            n.selected = true
            selected = 2
            selX = copyX
            selY = copyY
            selW = copyW
            selH = copyH
            n.beat += mScrollX - copyScroll
            n.insert()

        }
    }
}