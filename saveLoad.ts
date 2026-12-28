//settings.clear()

controller.A.onEvent(ControllerButtonEvent.Pressed, () => { // save song to settings
    saveSong(currentSong)
})

enum SongData {
    NumberOfTracks = 0,
    NumberOfInstruments = 1,
    /**ms*/NoteLength = 2, // ms
    MeasureLength = 3,
    /**2B*/TotalMeasures = 4 // 2B
}

enum TrackData {
    NumberOfMeasures = 0,
    NumberOfInstruments = 1,
    NumberOfNotes = 2,
    InstrumentsList = 3, // 3+

    NumberOfRepeats = 4,
    MeasuresWhereTrackRepeats = 5, // 5+
}

enum InstrumentData {
    /**1B*/Wave = 0,
    /**2B*/StartVol = 1, // 2B
    /**2B*/Attack = 3, // 2B
    /**2B*/Decay = 5, // 2B
    /**2B*/Sustain = 7, // 2B
    /**2B*/Release = 9, // 2B
    /**1B*/VolStartFre = 11,
    /**1B*/VolEndFre = 12,
    /**2B*/VolStartMult = 13, // 2B
    /**2B*/VolEndMult = 15, // 2B
    /**1B*/FreStartFre = 17,
    /**1B*/FreEndFre = 18,
    /**2B*/FreStartMult = 19, // 2B
    /**2B*/FreEndMult = 21 // 2B
}

enum NoteData {
    
    /**2B*/Beat = 0,
    StartNote = 2,
    EndNote = 3,
    Steps = 4
}

function saveSong(song: song) {
    let songBuffer = Buffer.create(6) // pack song data

    songBuffer[SongData.NumberOfTracks] = song.tracks.length
    songBuffer[SongData.NumberOfInstruments] = song.instruments.length
    songBuffer[SongData.NoteLength] = song.noteLength
    songBuffer[SongData.MeasureLength] = song.measureLength
    songBuffer.setNumber(NumberFormat.UInt16LE, SongData.TotalMeasures, song.measures)

    //game.splash(song.tracks[0].measures)
    //game.splash(song.measureLength)

    for (let i of song.instruments) { // pack instrument data
        let buf = Buffer.create(23)
        buf.setNumber(NumberFormat.UInt8LE, InstrumentData.Wave, i.wave)
        buf.setNumber(NumberFormat.UInt16LE, InstrumentData.StartVol, i.startVol)
        buf.setNumber(NumberFormat.UInt16LE, InstrumentData.Attack, i.attack)
        buf.setNumber(NumberFormat.UInt16LE, InstrumentData.Decay, i.decay)
        buf.setNumber(NumberFormat.UInt16LE, InstrumentData.Sustain, i.sustain)
        buf.setNumber(NumberFormat.UInt16LE, InstrumentData.Release, i.release)

        if (i.volLfo) {
            buf.setNumber(NumberFormat.UInt8LE, InstrumentData.VolStartFre, i.volLfo.startFrequency)
            buf.setNumber(NumberFormat.UInt8LE, InstrumentData.VolEndFre, i.volLfo.endFrequency)
            buf.setNumber(NumberFormat.UInt16LE, InstrumentData.VolStartMult, i.volLfo.startMult)
            buf.setNumber(NumberFormat.UInt16LE, InstrumentData.VolEndMult, i.volLfo.endMult)
        }

        if (i.freLfo) {
            buf.setNumber(NumberFormat.UInt8LE, InstrumentData.FreStartFre, i.freLfo.startFrequency)
            buf.setNumber(NumberFormat.UInt8LE, InstrumentData.FreEndFre, i.freLfo.endFrequency)
            buf.setNumber(NumberFormat.UInt16LE, InstrumentData.FreStartMult, i.freLfo.startMult)
            buf.setNumber(NumberFormat.UInt16LE, InstrumentData.FreEndMult, i.freLfo.endMult)
        }

        songBuffer = songBuffer.concat(buf)
    }

    //game.splash(songBuffer.length)

    for (let track of song.tracks) { // pack track data

        let buf = Buffer.create(track.instruments.length + 4)
        buf[TrackData.NumberOfMeasures] = track.measures
        buf[TrackData.NumberOfInstruments] = track.instruments.length
        buf.setNumber(NumberFormat.UInt16LE, TrackData.NumberOfNotes, track.notes.length)

        for (let p = 0; p < track.instruments.length; p++) { // which instruments are in this track
            buf[p + 4] = track.instruments[p].id
        }
        songBuffer = songBuffer.concat(buf)

        buf = Buffer.create(track.instruments.length * 2 + track.notes.length * 6)

        let p = 0
        for (let i of track.instruments) { // pack note data
            let totalNotes = 0
            let noteCountPosition = p

            p += 2 // Notes in track is 2 bytes

            for (let note of track.notes) {
                if (note.instrument.id == i.id) {
                    buf.setNumber(NumberFormat.UInt16LE, p + NoteData.Beat, note.beat)
                    buf.setNumber(NumberFormat.UInt8LE, p + NoteData.StartNote, note.sNote)
                    buf.setNumber(NumberFormat.UInt8LE, p + NoteData.EndNote, note.eNote)
                    buf.setNumber(NumberFormat.UInt16LE, p + NoteData.Steps, note.steps)
                    totalNotes++
                    p += 6
                }
            }
            // write total note count
            buf.setNumber(NumberFormat.UInt16LE, noteCountPosition, totalNotes)
        }

        songBuffer = songBuffer.concat(buf)

        // To do:
        // TrackData.NumberOfRepeats
        // TrackData.MeasuresWhereTrackRepeats
    }

    settings.writeBuffer("song1", songBuffer)
    console.log("saved")
    settings.writeNumber("song1MeasureDiv", song.measureDiv)
    console.log(songBuffer.toBase64())
}

function loadSong(buf: Buffer) {
    if (!buf) { console.log("No song found! :("); return }

    currentSong = new song(buf[SongData.NoteLength], buf.getNumber(NumberFormat.UInt16LE, SongData.TotalMeasures), buf[SongData.MeasureLength], settings.readNumber("song1MeasureDiv"))
    console.log(buf.getNumber(NumberFormat.UInt16LE, SongData.TotalMeasures))

    let p = 6 // keeps track of byte position

    console.log("instruments " + buf[SongData.NumberOfInstruments])

    currentSong.tracks.push(new track(currentSong, buf.getNumber(NumberFormat.UInt16LE, SongData.TotalMeasures)))

    for (let i = 0; i < buf[SongData.NumberOfInstruments]; i++) { // load instruments

        let volLFfo = undefined
        if (buf[p + 11] || buf[p + 12]) {
            volLFfo = { startFrequency: buf[p + InstrumentData.VolStartFre], endFrequency: buf[p + InstrumentData.VolEndFre], startMult: buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.VolStartMult), endMult: buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.VolEndMult) }
        }

        let freLfo = undefined
        if (buf[p + InstrumentData.FreStartFre] || buf[p + InstrumentData.FreEndFre]) {
            freLfo = { startFrequency: buf[p + InstrumentData.FreStartFre], endFrequency: buf[p + InstrumentData.FreEndFre], startMult: buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.FreStartMult), endMult: buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.FreEndMult) }
        }

        const inst = new instrument(buf[p + InstrumentData.Wave], buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.StartVol), buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.Attack), buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.Decay), buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.Sustain), buf.getNumber(NumberFormat.UInt16LE, p + InstrumentData.Release), volLFfo, freLfo, img`
            1 1 1 1 1 1 1 1 1
            1 9 9 9 9 9 9 9 1
            1 9 9 6 9 6 9 9 1
            1 9 9 6 9 6 9 9 1
            1 9 9 9 9 9 9 9 1
            1 9 6 9 9 9 6 9 1
            1 9 9 6 6 6 9 9 1
            1 9 9 9 9 9 9 9 1
            1 1 1 1 1 1 1 1 1
        `)
        currentSong.instruments.push(inst)

        p += 23
    }

    for (let t = 0; t < buf[SongData.NumberOfTracks]; t++) { // load tracks
        currentSong.tracks.push(new track(currentSong, buf[p + TrackData.NumberOfMeasures]))
        const numNotes = buf.getNumber(NumberFormat.UInt16LE, p + TrackData.NumberOfNotes)
        p += 4

        for (let i = 0; i < buf[p - 4 + TrackData.NumberOfInstruments]; i++) { // Determine which instruments are in this track
            currentSong.tracks[t].instruments.push(currentSong.instruments[buf[p + i]])
        }
        p += buf[p - 4 + TrackData.NumberOfInstruments]

        console.log("Total notes " + numNotes)

        for (let v = 0; v < currentSong.tracks[t].instruments.length; v++) {
            let numberOfNotes = buf.getNumber(NumberFormat.UInt16LE, p)
            p += 2
            //game.splash(numberOfNotes)

            for (let n = 0; n < numberOfNotes; n++) {
                new note(currentSong.tracks[t], currentSong.tracks[t].instruments[v], buf.getNumber(NumberFormat.UInt16LE, p + n * 6 + NoteData.Beat), buf.getNumber(NumberFormat.UInt8LE, p + n * 6 + NoteData.StartNote), buf.getNumber(NumberFormat.UInt8LE, p + n * 6 + NoteData.EndNote), music.lookupFrequency(buf.getNumber(NumberFormat.UInt8LE, p + n * 6 + NoteData.StartNote)), music.lookupFrequency(buf.getNumber(NumberFormat.UInt8LE, p + n * 6 + NoteData.EndNote)), buf.getNumber(NumberFormat.UInt16LE, p + n * 6 + NoteData.Steps))
            }
            p += numberOfNotes * 6
            console.log("Notes: " + numberOfNotes)
        }
    }
}

function exportSong(buf: Buffer) {
    console.log(buf.toBase64())
}

function initLoad() {
    if (!settings.exists("song1"))
        if (loadSongBuffer) {
            loadSong(loadSongBuffer)
        } else { // Default starting instruments? Will improve later.
            currentSong = new song(500, 8, 16, 4)
            //console.log("")
            new instrument(WaveType.triangle, 1000, 10, 50, 600, 10, { startFrequency: 20, endFrequency: 20, startMult: 40, endMult: 0 }, { startFrequency: 10, endFrequency: 10, startMult: 3, endMult: 0 })
            new instrument(WaveType.sine, 500, 10, 50, 300, 10, { startFrequency: 20, endFrequency: 20, startMult: 10, endMult: 0 }, { startFrequency: 12, endFrequency: 12, startMult: 3, endMult: 0 })
            new instrument(WaveType.sine, 250, 10, 50, 150, 10, { startFrequency: 20, endFrequency: 20, startMult: 6, endMult: 0 }, { startFrequency: 14, endFrequency: 14, startMult: 3, endMult: 0 })
            new instrument(WaveType.sine, 125, 10, 50, 75, 10, { startFrequency: 20, endFrequency: 20, startMult: 5, endMult: 0 }, { startFrequency: 20, endFrequency: 20, startMult: 3, endMult: 0 })
        }

    if (settings.exists("song1")) {
        console.log("loading...")
        loadSong(settings.readBuffer("song1"))
        exportSong(settings.readBuffer("song1"))
    }
}

function instrumentMap(n: number) { // Maybe decrease instrument data slightly by storing selected inst in only 4 bits?

}