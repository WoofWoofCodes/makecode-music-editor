class input {
    static thingys: input[] = []
    onInputRun: () => void

    static deflColor = 1
    static selectedColor = 8
    static hoveredColor = 5
    static selectedInput: input
    public isSelected = false
    public min = 0
    public max = 1024

    constructor(public title: string, public x: number, public y: number, public text?: string, public w?: number, public h?: number, public font?: image.Font) {
        input.thingys.push(this)
        if (!text) this.text = "input"
        if (!font) this.font = image.font8
        if (!w) this.w = this.font.charWidth * this.text.length + 2
        if (!h) this.h = this.font.charHeight + 2
    }

    public static clear() {
        input.thingys = []
    }

    public draw(target: Image) {
        let hovered = (browserEvents.mouseX() > this.x && browserEvents.mouseX() < this.x + this.w && browserEvents.mouseY() > this.y && browserEvents.mouseY() < this.y + this.h) 
        target.drawRect(this.x, this.y, this.w, this.h, this.isSelected ? input.selectedColor : hovered ? input.hoveredColor : input.deflColor)
        
        target.print(this.text, this.x + 1, this.y + 1, 2, this.font)

        target.print(this.title, this.x - 1, this.y - 8, 1)
    }

    public onInput(funct: () => void) {
        this.onInputRun = funct
    }
}

function click() {
    if (input.selectedInput) {

        if (keyToString(recentClick) == "-") input.selectedInput.text = input.selectedInput.text.slice(0, input.selectedInput.text.length - 1)
        else if (parseInt(input.selectedInput.text) > input.selectedInput.max) return
        else input.selectedInput.text = input.selectedInput.text + keyToString(recentClick)
            
        if (input.selectedInput.text == "") input.selectedInput.text = "0"
        else if (input.selectedInput.text.charAt(0) == "0") input.selectedInput.text = input.selectedInput.text.slice(1)
            
        input.selectedInput.onInputRun()
        
        if (editingInstr != -1) instNoteNums = instNote.load().toArray(NumberFormat.UInt16LE)
        
    } else if (selected > 1) {
        selected = 0
        for (let i of currentSong.tracks) {
            for (let n = 0; n < i.notes.length; n++) {
                if (i.notes[n].selected) {
                    i.notes[n].destroy()
                    n--
                }
            }
        }
    }
}

function createInstEditorInputs() {

    let wave = new input("Wave", 23, 74, currentSong.instruments[editingInstr].wave.toString(), 28)
    wave.onInput(() => {
        currentSong.instruments[editingInstr].wave = Math.constrain(parseInt(wave.text), 1, 18)
    })

    let maxvol = new input("Start", 70, 74, currentSong.instruments[editingInstr].startVol.toString(), 28)
    maxvol.onInput(() => {
        currentSong.instruments[editingInstr].startVol = Math.constrain(parseInt(maxvol.text), 0, 1024)
    })

    let attack = new input("Attack", 116, 74, currentSong.instruments[editingInstr].attack.toString(), 28)
    attack.onInput(() => {
        currentSong.instruments[editingInstr].attack = Math.constrain(parseInt(attack.text), 0, 1024)
    })

    let decay = new input("Decay", 23, 93, currentSong.instruments[editingInstr].decay.toString(), 28)
    decay.onInput(() => {
        currentSong.instruments[editingInstr].decay = Math.constrain(parseInt(decay.text), 0, 1024)
    })

    let sustain = new input("Sustain", 70, 93, currentSong.instruments[editingInstr].sustain.toString(), 28)
    sustain.onInput(() => {
        currentSong.instruments[editingInstr].sustain = Math.constrain(parseInt(sustain.text), 0, 1024)
    })

    let release = new input("Release", 116, 93, currentSong.instruments[editingInstr].release.toString(), 28)
    release.onInput(() => {
        currentSong.instruments[editingInstr].release = Math.constrain(parseInt(release.text), 0, 1024)
    })
}

function createInstEditorLFOInputs() {
    let volLfoStartMult = new input("S PWR", 20, 92, (currentSong.instruments[editingInstr].volLfo) ? currentSong.instruments[editingInstr].volLfo.startMult.toString() : "0", 28)
    volLfoStartMult.onInput(() => {
        if (!currentSong.instruments[editingInstr].volLfo) currentSong.instruments[editingInstr].volLfo = {startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0}
        currentSong.instruments[editingInstr].volLfo.startMult = Math.constrain(parseInt(volLfoStartMult.text), 0, 1024)
    })

    let volLfoEndMult = new input("E PWR", 53, 92, (currentSong.instruments[editingInstr].volLfo) ? currentSong.instruments[editingInstr].volLfo.endMult.toString() : "0", 28)
    volLfoEndMult.onInput(() => {
        if (!currentSong.instruments[editingInstr].volLfo) currentSong.instruments[editingInstr].volLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
        currentSong.instruments[editingInstr].volLfo.endMult = Math.constrain(parseInt(volLfoEndMult.text), 0, 1024)
    })

    let volLfoStartFre = new input("S FRE", 20, 110, (currentSong.instruments[editingInstr].volLfo) ? currentSong.instruments[editingInstr].volLfo.startFrequency.toString() : "0", 28)
    volLfoStartFre.onInput(() => {
        if (!currentSong.instruments[editingInstr].volLfo) currentSong.instruments[editingInstr].volLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
        currentSong.instruments[editingInstr].volLfo.startFrequency = Math.constrain(parseInt(volLfoStartFre.text), 0, 1024)
    })

    let volLfoEndFre = new input("E FRE", 53, 110, (currentSong.instruments[editingInstr].volLfo) ? currentSong.instruments[editingInstr].volLfo.endFrequency.toString() : "0", 28)
    volLfoEndFre.onInput(() => {
        if (!currentSong.instruments[editingInstr].volLfo) currentSong.instruments[editingInstr].volLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
        currentSong.instruments[editingInstr].volLfo.endFrequency = Math.constrain(parseInt(volLfoEndFre.text), 0, 1024)
    })


    let freLfoStartMult = new input("S PWR", 95, 92, (currentSong.instruments[editingInstr].freLfo) ? currentSong.instruments[editingInstr].freLfo.startMult.toString() : "0", 28)
    freLfoStartMult.onInput(() => {
        if (!currentSong.instruments[editingInstr].freLfo) currentSong.instruments[editingInstr].freLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
        currentSong.instruments[editingInstr].freLfo.startMult = Math.constrain(parseInt(freLfoStartMult.text), 0, 1024)
    })

    let freLfoEndMult = new input("E PWR", 128, 92, (currentSong.instruments[editingInstr].freLfo) ? currentSong.instruments[editingInstr].freLfo.endMult.toString() : "0", 28)
    freLfoEndMult.onInput(() => {
        if (!currentSong.instruments[editingInstr].freLfo) currentSong.instruments[editingInstr].freLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
        currentSong.instruments[editingInstr].freLfo.endMult = Math.constrain(parseInt(freLfoEndMult.text), 0, 1024)
    })

    let freLfoStartFre = new input("S FRE", 95, 110, (currentSong.instruments[editingInstr].freLfo) ? currentSong.instruments[editingInstr].freLfo.startFrequency.toString() : "0", 28)
    freLfoStartFre.onInput(() => {
        if (!currentSong.instruments[editingInstr].freLfo) currentSong.instruments[editingInstr].freLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
        currentSong.instruments[editingInstr].freLfo.startFrequency = Math.constrain(parseInt(freLfoStartFre.text), 0, 1024)
    })

    let freLfoEndFre = new input("E FRE", 128, 110, (currentSong.instruments[editingInstr].freLfo) ? currentSong.instruments[editingInstr].freLfo.endFrequency.toString() : "0", 28)
    freLfoEndFre.onInput(() => {
        if (!currentSong.instruments[editingInstr].freLfo) currentSong.instruments[editingInstr].freLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
        currentSong.instruments[editingInstr].freLfo.endFrequency = Math.constrain(parseInt(freLfoEndFre.text), 0, 1024)
    })
}

function createMainInputs() {
    let measures = new input("measures", 19, 106, currentSong.tracks[0].measures.toString(), 30)
    measures.onInput(() => {

        currentSong.measures = Math.constrain(parseInt(measures.text), 0, 1024)
        currentSong.length = Math.constrain(parseInt(measures.text), 0, 1024) * currentSong.measureLength
    })

    let tempo = new input("note length", 75, 106, noteLength.toString(), 30)
    tempo.onInput(() => {

        noteLength = Math.constrain(parseInt(tempo.text), 0, 127)
        currentSong.noteLength = noteLength
        for (let i of currentSong.tracks) {
            for (let n of i.notes) {
                n.length = n.steps * noteLength
            }
        }
    })
}

function createTrackInputs() {
    let measures = new input("measures", 19, 106, currentSong.tracks[0].measures.toString(), 30)
    measures.onInput(() => {
        currentSong.tracks[0].measures = Math.constrain(parseInt(measures.text), 0, 1024)
        currentSong.tracks[0].length = Math.constrain(parseInt(measures.text), 0, 1024) * currentSong.measureLength
    })
}