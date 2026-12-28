game.stats = true
enableAllKeys()

const selectedInstColor = 5
const selectedInstLineColor = 6
const noteColor = 7
const noteLineColor = 8
const selectedInstBoxColor = 5

let hoverInst = -1
let editingInstr = -1
let editingTrack = -1

let iListScroll = 0
let mScrollX = 0

let tScrollY = 0
let tScrollX = 0

let lfoMenuOpen = false

let instNote: note // for instrument editor display
let instNoteFre = 500
let instNoteNums: number[]

let currentSong: song

let selectorState = 0
/**
 * 0: off, 
 * 1: creating, 
 * 2: released, 
 * 3: moving
 */
let selected = 0
let selX = 0
let selY = 0
let selW = 0
let selH = 0
let dragX = 0
let dragY = 0

//Buffer.fromBase64("BAHoA8gAFBQoAAAACgoDAAAAA/QBZAAUFAoAAAAMDAMAAAAD+gAyABQUBgAAAA4OAwAAAAN9ABkAFBQFAAAAFBQDAAAAAAAiAAAAO7ICAAAvsgIAACOyAgAAF7ICHgAvsgIkAC+yAicAMbICKgAzsgItAC+yAjAALrICMAA6sgIwACKyAjAAFrICTgAusgJUADayAlcANLICWgAzsgJdAC+yAmAALLICYAA4sgJgACCyAmAAFLICeAAqsgJ+AC+yAoQANrIChwA4sgKKADqyAo0ANrICkAA0sgKZADSyAqIANrICqwA2sgK0ADOyAroAMbICEgAJADuyAgkAL7ICCQAjsgIJABeyAjkAOrICOQAusgI5ACKyAjkAFrICaQAgsgJpABSyAmkAOLICaQAssgKQACiyApkAKLICogAqsgKrACqyArQAJ7ICugAlsgISABIAO7ICEgAvsgISACOyAhIAF7ICQgA6sgJCAC6yAkIAIrICQgAWsgJyADiyAnIALLICcgAgsgJyABSyApAAG7ICmQAbsgKiAB2yAqsAHbICtAAasgK6ABiyAg==")
//Buffer.fromBase64("BQGQAQoAMgBYAgoAFBQoAAAACgoDAAAAA/QBCgAyACwBCgAUFAoAAAAMDAMAAAAD+gAKADIAlgAKABQUBgAAAA4OAwAAAAN9AAoAMgBLAAoAFBQFAAAAFBQDAAAAAcgACgDoA8gACgAAAAAAAAAAAAAAAAAtAAAAIrwCAAAXvAIAAAq8AgAALjwAAAAdRBYAAEbQAgwAIrwCDAAXvAIMAAq8AhAARjwAFABGPAAYACC8AhgAFLwCGAAIvAIYACw8ABgARNACJAAgvAIkABS8AiQACLwCKABEPAAsAEQ8ADAAIbwCMAAVvAIwAAm8AjAALTwAMABF0AI8ACG8AjwAFbwCPAAJvAJAAEU8AEQARTwASAAlvAJIABm8AkgADbwCSAAxPABIAEnwAEwAQfAAUABJ8ABUACS8AlQAGLwCVAAMvAJUADA8AFQASPAAWABB8ABcAEjwAAAAGAAAAEa8AgYARrwCCQBBvAIMAEa8AhIARrwCFQBBvAIYAES8Ah4ARLwCIQBBvAIkAES8AioARLwCLQBBvAIwAEW8AjYARbwCOQBBvAI8AEW8AkIARbwCRQBBvAJIAEm8Ak4ASbwCUQBBvAJUAEi8AloASLwCXQBBvAIAAAAA")
//Buffer.fromBase64("BAHoAwoAMgBYAgoAFBQKAAAACgoDAAAAA/QBCgAyACwBCgAUFAoAAAAMDAMAAAAD+gAKADIAlgBkABQUBgAAAA4OAwAAAAMsAQoAMgBLACgAFBQFAAAAFBQDAAAAIQAAAB5oAQAAEmgBBgAetAAJAB60AAwAHrQADwAStAASABJoARsAHrQAHgAetAAhAB60ACQAIbQAJwAgtAAqABy0AC0AF7QAMAAcaAEwABBoATYAHLQAOQActAA8ABy0AD8AGbQAQgAZtABFABxoAUsAHrQATgActABRACVoAVEAIGgBUQAcaAFXACNoAVcAHmgBVwAZaAFdACG0AF0AHLQAXQAZtAAAABAAAAAqPAAAAEKkARUAQjwAGABAPAAbAEI8ACEAQjwAJABFPAAnAEA8AC0AQjwAMABApAFFAEA8AEgAPTwASwBAPABRAEW0AFcARLQAXQBAPAAHAAAANuwEFQAqGAYwADSwBEUAMZQCUQA5LAFXADgsAV0ANHgA")
//Buffer.fromBase64("YAAYAwQB6AMKAGQAWAIKABQUHgAAAAoKAwAAAAMAAAUAAABkAAoAFBSWAAAADAwDAAAAA/oAFAAyAJYAZAAUFAYAAAAODgMAAAADLAEKADIASwAoABQUBQAAABQUAwAAADQAAAAeHmgBAAAGBpQCAAASEpQCBgAeHrQACQAeHrQADAAeHrQADAAGBpQCDAASEpQCDwAlJQwDEgAoKFgCGAAGBpQCGAASEpQCGwAeHrQAHgAeHrQAIQAeHrQAJAAhIbQAJAAGBpQCJAASEpQCJwAgILQAJwAjI9ACKgAcHLQAKgAqKhwCKgAmJhwCLQAXF7QAMAAcHGgBMAAEBJQCMAAQEJQCNgAcHLQAOQAcHLQAPAAcHLQAPAAEBJQCPAAQEJQCPwAZGbQAPwAhIdACQgAZGbQAQgAlJRwCRQAcHGgBSAAEBJQCSAAQEJQCSwAeHrQATgAcHLQAUQAlJWgBUQAgIGgBUQAcHGgBVAAEBJQCVAAQEJQCVwAjI2gBVwAeHmgBVwAZGWgBXQAhIbQAXQAcHLQAXQAZGbQACAAAAD09WAIAAEJCWAIAADY2WAIAADExWAIwAEBAWAIwADQ0WAIwADs7WAIwAC8vWAIWAAAAQkKkAQAAKiqEAxUAJSU4BBUAMTE4BBUAQkJ4ABgAQEB4ABsAQkJ4ACEAQkJ4ACQARUV4ACcAQEB4AC0AQkJ4ADAAQECkATAALy+EAzAAKCiEA0UANDSUAkUAKiqUAkUAQEB4AEgAPT14AEsAQEB4AFEARUW0AFcARES0AF0AQEB4AAoAAAA5ObAEAAA2NrAEAAA9PbAEFQAqKhgGMAA0NLAEMAA4OLAERQAxMZQCUQA5OSwBVwA4OCwBXQA0NHgA")
//Buffer.fromBase64("MAAYAwQP6AMKADIAWAIKABQUFAAAAAoKAwAAAA/IAAoAMgDIAA8AFBRkAAAADAwDAAAAA/oACgAyAJYACgAUFAYAAAAODgMAAAABWAIKADIAlgAUABQURgAAABQUAwAAACMAAAAgIDwAAwAjI3gAAwAgIHgABgAnJ3gABgAgIHgACQAbGzwACQAgIDwADAAfHzwADAAbGzwADwAjI3gADwAgIHgAEgAiIngAEgAbG3gAFQAfHzwAFQAYGDwAGAAgIDwAGAAXFzwAGwAXF3gAGwAaGngAHgAWFngAHgAbG3gAIQAXFzwAIQAUFDwAIQAgIDwAJAAbGzwAJAAWFjwAJwAbG3gAJwAeHngAJwAjI3gAKgAiIngAKgAnJ3gALQAiIjwALQAbGzwALQAPDzwALQAUH/AAEAAAABQUWAIAACwsWAIJABQP8AAJACwn8AAMAA8PWAIMACcnWAIVAA8Q8AAVACco8AAYABAQWAIYACgoWAIhABAb8AAhACkz8AAkABsbWAIkADMzWAItABsU8AAtADMs8AAAAAQAAAA4OFgCDAAzM1gCGAA0NFgCJAA7O1gC")
//Buffer.fromBase64("wAMYAzwHAgoACgAUACgACgAUFAoAAAAKCgMAAAAD9AEKADIALAEKABQUCgAAAAwMAwAAAANkAAoAMgBkAAoAFBQGAAAADg4DAAAAA68ACgAyAEsACgAUFAUAAAAUFAMAAAAFFAAKADIAAAAAABQUAAAAABQUAwAAAAUUAAoAMgAUAGQAFBQAAAAAFBQDAAAABPQBCgAyAEsACgAUFAUAAAAUFAMAAAAwAAAAHBwKAAkAGhoKABIAHx8HABIAJCQHABgAGBgKACEAHBwKACoAGhoHACoAHx8HADAAExMKADkAGBgKAEIAFRUHAEIAGhoHAEgAGhoKAFEAHR0KAFoAGhoHAFoAICAHAGAAHBwKAGkAGhoKAHIAHx8HAHIAJCQHAHgAGBgKAIEAHBwKAIoAGhoHAIoAHx8HAJAAExMKAJkAGBgKAKIAGhoHAKIAFRUHAKgAGhoKALEAHR0KALoAGhoHALoAICAHAMAAHBwKAMkAGhoKANIAHx8HANIAJCQHANgAGBgKAOEAHBwKAOoAGhoHAOoAHx8HAPAAExMKAPkAGBgKAAIBFRUHAAIBGhoHAAgBGhoKABEBHR0KABoBGhoHABoBICAHAAAACABpABoaCgCBABMTCgCZABERCgCxAB0dCgDJABoaCgDhABMTCgD5ABERCgARAR0dCgAAACgAcgACAgEAdAACAgEAigACAgEAjAACAgEAogACAgEApAACAgEAwAACAgEAwwACAgEAyQACAgEAygACAgEAzAACAgEAzQACAgEAzwACAgEA2AACAgEA2wACAgEA4QACAgEA4gACAgEA5QACAgEA5gACAgEA6QACAgEA6gACAgEA6wACAgEA7AACAgEA7QACAgEA8AACAgEA9gACAgEA9wACAgEA+QACAgEA+gACAgEA/AACAgEABQECAgEACAECAgEACQECAgEADgECAgEAEQECAgEAEgECAgEAEwECAgEAFAECAgEAFQECAgEAFwECAgEADwB1AAICAgCNAAICAgClAAICAgC0AAICAQC6AAICAQDGAAICAQDSAAICAQDVAAICAQDeAAICAQDzAAICAQD/AAICAQACAQICAQALAQICAQAaAQICAQAdAQICAQAAAA==")
//Buffer.fromBase64("YAAYAzwFASYCMgBkAJAByAAUFDwAAAAKCgMAAAAD9AEyAGQALAEeABQUCgAAAAwMAwAAAAUKAAoAPAAEAA8AFBQBAAAADg4DAAAAA30ACgAyAEsACgAUFAUAAAAUFAMAAAAD9AEKADIASwAKABQUBQAAABQUAwAAAA0AAAAVFQwAAAAJCQcADAAQEAYAEgAJCQ0AGAAVFQwAJAAQEAYAKgAJCQ0AMAAVFQwAPAAQEAYAQgAJCQ0ASAAVFQwAVAAQEAYAWgAJCQwAFgAGADAwBwAGAC0tBwAMADIyBwASADU1BAAVADQ0BgAeAC0tBwAeADAwBwAkACsrBAAnAC0tBAAqACsrBAAtAC0tBgA2ADAwBwA2AC0tBwA8ADIyBwBCADc3BABFADk5BgBOADw8BwBOAC0tBwBOADAwBwBUADs7BwBaADc3BABdADk5BgAsAAAAAwMBAAMAAwMBAAYAAwMCAAkAAwMBAAoAAwMBAAwAAwMBAA0AAwMBAA8AAwMBABIAAwMCABUAAwMBABgAAwMBABsAAwMBAB4AAwMCACEAAwMBACMAAwMBACYAAwMBACcAAwMBACoAAwMBACsAAwMBAC0AAwMBAC4AAwMBADAAAwMBADMAAwMBADYAAwMCADkAAwMBADoAAwMBADwAAwMBAD0AAwMBAD4AAwMBAD8AAwMBAEIAAwMBAEUAAwMBAEYAAwMBAEgAAwMBAEsAAwMBAEwAAwMBAE4AAwMBAFEAAwMBAFIAAwMBAFQAAwMBAFUAAwMBAFcAAwMBAFoAAwMBAF0AAwMCAAMAHgA3NwcANgA4OAcATgA5OQcAAAA=")
//"YAAYAzwFAyADCgDoA1gCyAAUFAAAAAAKCgMAAAAD9AEyAGQALAFkABQUCgAAAAwMAwAAAAUeAAAAMgAPAEYAFBQBAAAADg4DAAAAA30ACgAyAEsACgAUFAUAAAAUFAMAAAAD9AEKADIASwAKABQUBQAAABQUAwAAAA0AAAAVFQwAAAAJCQcADAAQEAYAEgAJCQ0AGAAVFQwAJAAQEAYAKgAJCQ0AMAAVFQwAPAAQEAYAQgAJCQ0ASAAVFQwAVAAQEAYAWgAJCQwAGQAGADAwBwAGAC0tBwAGACgoBwAGACQkBwAMADIyBwASADU1BAAVADQ0BgAeAC0tBwAeADAwBwAkACsrBAAnAC0tBAAqACsrBAAtAC0tBgA2ADAwBwA2AC0tBwA8ADIyBwBCADc3BABFADk5BgBOADw8BwBOAC0tBwBOADAwBwBOACgoBwBUADs7BwBaADc3BABdADk5BgAsAAAAAwMBAAMAAwMBAAYAAwMCAAkAAwMBAAoAAwMBAAwAAwMBAA0AAwMBAA8AAwMBABIAAwMCABUAAwMBABgAAwMBABsAAwMBAB4AAwMCACEAAwMBACMAAwMBACYAAwMBACcAAwMBACoAAwMBACsAAwMBAC0AAwMBAC4AAwMBADAAAwMBADMAAwMBADYAAwMCADkAAwMBADoAAwMBADwAAwMBAD0AAwMBAD4AAwMBAD8AAwMBAEIAAwMBAEUAAwMBAEYAAwMBAEgAAwMBAEsAAwMBAEwAAwMBAE4AAwMBAFEAAwMBAFIAAwMBAFQAAwMBAFUAAwMBAFcAAwMBAFoAAwMBAF0AAwMCAAQAHgAhIQcANgAmJgcANgA0NAcATgA5OQcAAA="
//const loadSongBuffer: Buffer = Buffer.fromBase64("LAEZBTwFAegDCgAyAFgCCgAUFCgAAAAKCgMAAAAPkAHIADIAkAFkABQUCgAAAAwMAwAAAA8gAzwA9AH0ARQAFBQGAAAADg4DAAAAEOgDCgAyAAAAEAAUFAAAAAAUFAMAAAAFAAAAAAAEZADoAxQUFAAAABQUAwAAACwBAAAlJQEAAQAsLAEAAgAxMQEAAwAqKgEABAAsLAEABQAlJQEABgAsLAEABwAxMQEACAAqKgEACQAsLAEACgAlJQEACwAsLAEADAAxMQEADQAqKgEADgAsLAEADwAlJQEAEAAsLAEAEQAxMQEAEgAqKgEAEwAsLAEAFAAlJQEAFQAsLAEAFgAxMQEAFwAqKgEAGAAsLAEAGQAlJQEAGgAsLAEAGwAxMQEAHAAqKgEAHQAsLAEAHgAlJQEAHwAsLAEAIAAxMQEAIQAqKgEAIgAsLAEAIwAlJQEAJAAsLAEAJQAxMQEAJgAqKgEAJwAsLAEAKAAlJQEAKQAsLAEAKgAxMQEAKwAqKgEALAAsLAEALQAlJQEALgAsLAEALwAxMQEAMAAqKgEAMQAsLAEAMgAlJQEAMwAsLAEANAAxMQEANQAqKgEANgAsLAEANwAlJQEAOAAsLAEAOQAxMQEAOgAqKgEAOwAsLAEAPAAlJQEAPQAsLAEAPgAxMQEAPwAqKgEAQAAsLAEAQQAlJQEAQgAsLAEAQwAxMQEARAAqKgEARQAsLAEARgAlJQEARwAsLAEASAAxMQEASQAqKgEASgAsLAEASwAlJQEATAAsLAEATQAxMQEATgAqKgEATwAsLAEAUAAlJQEAUQAsLAEAUgAxMQEAUwAqKgEAVAAsLAEAVQAlJQEAVgAsLAEAVwAxMQEAWAAqKgEAWQAsLAEAWgAlJQEAWwAsLAEAXAAxMQEAXQAqKgEAXgAsLAEAXwAlJQEAYAAsLAEAYQAxMQEAYgAqKgEAYwAsLAEAZAAlJQEAZQAsLAEAZgAxMQEAZwAqKgEAaAAsLAEAaQAlJQEAagAsLAEAawAxMQEAbAAqKgEAbQAsLAEAbgAlJQEAbwAsLAEAcAAxMQEAcQAqKgEAcgAsLAEAcwAlJQEAdAAsLAEAdQAxMQEAdgAqKgEAdwAsLAEAeAAlJQEAeQAsLAEAegAxMQEAewAqKgEAfAAsLAEAfQAlJQEAfgAsLAEAfwAxMQEAgAAqKgEAgQAsLAEAggAlJQEAgwAsLAEAhAAxMQEAhQAqKgEAhgAsLAEAhwAlJQEAiAAsLAEAiQAxMQEAigAqKgEAiwAsLAEAjAAlJQEAjQAsLAEAjgAxMQEAjwAqKgEAkAAsLAEAkQAlJQEAkgAsLAEAkwAxMQEAlAAqKgEAlQAsLAEAlgAlJQEAlwAsLAEAmAAxMQEAmQAqKgEAmgAsLAEAmwAlJQEAnAAsLAEAnQAxMQEAngAqKgEAnwAsLAEAoAAlJQEAoQAsLAEAogAxMQEAowAqKgEApAAsLAEApQAlJQEApgAsLAEApwAxMQEAqAAqKgEAqQAsLAEAqgAlJQEAqwAsLAEArAAxMQEArQAqKgEArgAsLAEArwAlJQEAsAAsLAEAsQAxMQEAsgAqKgEAswAsLAEAtAAlJQEAtQAsLAEAtgAxMQEAtwAqKgEAuAAsLAEAuQAlJQEAugAsLAEAuwAxMQEAvAAqKgEAvQAsLAEAvgAlJQEAvwAsLAEAwAAxMQEAwQAqKgEAwgAsLAEAwwAlJQEAxAAsLAEAxQAxMQEAxgAqKgEAxwAsLAEAyAAlJQEAyQAsLAEAygAxMQEAywAqKgEAzAAsLAEAzQAlJQEAzgAsLAEAzwAxMQEA0AAqKgEA0QAsLAEA0gAlJQEA0wAsLAEA1AAxMQEA1QAqKgEA1gAsLAEA1wAlJQEA2AAsLAEA2QAxMQEA2gAqKgEA2wAsLAEA3AAlJQEA3QAsLAEA3gAxMQEA3wAqKgEA4AAsLAEA4QAlJQEA4gAsLAEA4wAxMQEA5AAqKgEA5QAsLAEA5gAlJQEA5wAsLAEA6AAxMQEA6QAqKgEA6gAsLAEA6wAlJQEA7AAsLAEA7QAxMQEA7gAqKgEA7wAsLAEA8AAlJQEA8QAsLAEA8gAxMQEA8wAqKgEA9AAsLAEA9QAlJQEA9gAsLAEA9wAxMQEA+AAqKgEA+QAsLAEA+gAlJQEA+wAsLAEA/AAxMQEA/QAqKgEA/gAsLAEA/wAlJQEAAAEsLAEAAQExMQEAAgEqKgEAAwEsLAEABAElJQEABQEsLAEABgExMQEABwEqKgEACAEsLAEACQElJQEACgEsLAEACwExMQEADAEqKgEADQEsLAEADgElJQEADwEsLAEAEAExMQEAEQEqKgEAEgEsLAEAEwElJQEAFAEsLAEAFQExMQEAFgEqKgEAFwEsLAEAGAElJQEAGQEsLAEAGgExMQEAGwEqKgEAHAEsLAEAHQElJQEAHgEsLAEAHwExMQEAIAEqKgEAIQEsLAEAIgElJQEAIwEsLAEAJAExMQEAJQEqKgEAJgEsLAEAJwElJQEAKAEsLAEAKQExMQEAKgEqKgEAKwEsLAEAPAAAABkZBAAFACAgBAAKACUlBAAPAB4eBAAUACAgBAAZABkZBAAeACAgBAAjACMjBAAoAB4eBAAtACAgBAAyABcXBAA3AB4eBAA8ACMjBABBABwcBABGAB4eBABLABcXBABQAB4eBABVACMjBABaACAgBABfACUlBABkABkZBABpACAgBABuACUlBABzAB4eBAB4ACAgBAB9ABkZBACCACAgBACHACMjBACMAB4eBACRACAgBACWABcXBACbAB4eBACgACMjBAClABwcBACqAB4eBACvABcXBAC0AB4eBAC5ACMjBAC+ACAgBADDACUlBADIABkZBADNACAgBADSACUlBADXAB4eBADcACAgBADhABkZBADmACAgBADrACMjBADwAB4eBAD1ACAgBAD6ABcXBAD/AB4eBAAEASMjBAAJARwcBAAOAR4eBAATARcXBAAYAR4eBAAdASMjBAAiASAgBAAnASUlBAAQAGQADQ0aAH0AGRkGAH0ADQ0GAIIAFxcVAJYAEhIaAK8AFRUGAK8ACQkGALQAFBQVAMgADQ0aAOEAGRkGAOEADQ0GAOYAFxcVAPoAEhIaABMBFRUGABMBCQkGABgBFBQVABgAAAANDQEABQANDQEAGQANDQEAHgANDQEAMgALCwEANwALCwEASwALCwEAUAALCwEAZAANDQEAaQANDQEAfQANDQEAggANDQEAlgALCwEAmwALCwEArwALCwEAtAALCwEAyAANDQEAzQANDQEA4QANDQEA5gANDQEA+gALCwEA/wALCwEAEwELCwEAGAELCwEAAQAAAAoKKgA=")

const loadSongBuffer = false//Buffer.fromBase64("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FgEqKgEAFwEsLAEAGAElJQEAGQEsLAEAGgExMQEAGwEqKgEAHAEsLAEAHQElJQEAHgEsLAEAHwExMQEAIAEqKgEAIQEsLAEAIgElJQEAIwEsLAEAJAExMQEAJQEqKgEAJgEsLAEAJwElJQEAKAEsLAEAKQExMQEAKgEqKgEAKwEsLAEAPAAAABkZBAAFACAgBAAKACUlBAAPAB4eBAAUACAgBAAZABkZBAAeACAgBAAjACMjBAAoAB4eBAAtACAgBAAyABcXBAA3AB4eBAA8ACMjBABBABwcBABGAB4eBABLABcXBABQAB4eBABVACMjBABaACAgBABfACUlBABkABkZBABpACAgBABuACUlBABzAB4eBAB4ACAgBAB9ABkZBACCACAgBACHACMjBACMAB4eBACRACAgBACWABcXBACbAB4eBACgACMjBAClABwcBACqAB4eBACvABcXBAC0AB4eBAC5ACMjBAC+ACAgBADDACUlBADIABkZBADNACAgBADSACUlBADXAB4eBADcACAgBADhABkZBADmACAgBADrACMjBADwAB4eBAD1ACAgBAD6ABcXBAD/AB4eBAAEASMjBAAJARwcBAAOAR4eBAATARcXBAAYAR4eBAAdASMjBAAiASAgBAAnASUlBAAQAGQADQ0aAH0AGRkGAH0ADQ0GAIIAFxcVAJYAEhIaAK8AFRUGAK8ACQkGALQAFBQVAMgADQ0aAOEAGRkGAOEADQ0GAOYAFxcVAPoAEhIaABMBFRUGABMBCQkGABgBFBQVABgAAAANDQEABQANDQEAGQANDQEAHgANDQEAMgALCwEANwALCwEASwALCwEAUAALCwEAZAANDQEAaQANDQEAfQANDQEAggANDQEAlgALCwEAmwALCwEArwALCwEAtAALCwEAyAANDQEAzQANDQEA4QANDQEA5gANDQEA+gALCwEA/wALCwEAEwELCwEAGAELCwEAAQAAAAoKKgA=")

//% shim=music::queuePlayInstructions
function playSound(timeDelta: number, buf: Buffer) { }

//% shim=music::stopPlaying
function stopPlaying() { }

const MAX_VOL = 65536 // = 2 ** 16 -> 2 byte unsigned integer limit

// middle c = 37 / 262hz
// music.lookupFrequency  max 96  min 0

/*
waveform  8
unused	8
frequency (hz)	16
duration (ms)	16
start volume	16
end volume	16
end frequency	16
*/

interface lfo {
    startFrequency: number
    endFrequency: number
    startMult: number
    endMult: number
}

class song {

    tracks: track[] = []
    instruments: instrument[] = []
    buffer: Buffer

    playing = false

    length: number
    constructor(public noteLength: number, public measures: number, public measureLength: number, public measureDiv: number) {
        this.length = measures * measureLength
        console.log(this.length)
    }

    play(start?: number) {
        playSong(this, start)
    }
}

class track {

    length: number
    lowestNote: number
    highestNote: number

    note = 0 // for keeping track of position while playing

    instruments: instrument[] = []
    notes: note[] = []

    constructor(public song: song, public measures: number) {
        this.instruments = []
        this.length = measures * song.measureLength
    }

    sort() {
        this.notes.sort((n1, n2) => {
            return n1.beat - n2.beat
        })
    }
}

class instrument {
    id: number
    static instIds = 0
    
    constructor(public wave: WaveType, public startVol: number, public attack: number, public decay: number, public sustain: number, public release: number, public volLfo?: lfo, public freLfo?: lfo, public icon?: Image) {
        
        if (!icon) this.icon = img`
            1 1 1 1 1 1 1 1 1
            1 7 7 7 7 7 7 7 1
            1 7 7 b 7 b 7 7 1
            1 7 7 b 7 b 7 7 1
            1 7 7 7 7 7 7 7 1
            1 7 b 7 7 7 b 7 1
            1 7 7 b b b 7 7 1
            1 7 7 7 7 7 7 7 1
            1 1 1 1 1 1 1 1 1
        `
        this.id = instrument.instIds
        instrument.instIds++
    }

    public addToBuf(buf: Buffer, ptr: number, note: note, vol?: number) {
        if (!this.hasLfo()) {
            
            writeToBuffer(buf, ptr, this.wave, this.attack, note.sHz, note.sHz, 0, this.startVol * (vol ? (vol / 1024) : 1)) // attack
            writeToBuffer(buf, ptr + 12, this.wave, this.decay, note.sHz, Math.map(this.decay, 0, this.decay + Math.constrain((note.length - this.attack - this.decay), 1, note.length), note.sHz, note.eHz), this.startVol * (vol ? (vol / 1024) : 1), this.sustain * (vol ? (vol / 1024) : 1)) // decay
            writeToBuffer(buf, ptr + 24, this.wave, Math.constrain((note.length - this.attack - this.decay), 1, note.length), Math.map(this.decay, 0, this.decay + Math.constrain((note.length - this.attack - this.decay), 1, note.length), note.sHz, note.eHz), note.eHz, this.sustain * (vol ? (vol / 1024) : 1), this.sustain * (vol ? (vol / 1024) : 1)) // sustain
            writeToBuffer(buf, ptr + 36, this.wave, this.release, note.eHz, note.eHz, this.sustain * (vol ? (vol / 1024) : 1), 0) // release
            return ptr + 12 * 4

        } else {

            if (!this.volLfo) this.volLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
            if (!this.freLfo) this.freLfo = { startFrequency: 0, endFrequency: 0, startMult: 0, endMult: 0 }
            for (let i = 0; i < note.length + this.release; i++) {
                writeToBuffer(buf, ptr + 12 * i,
                    this.wave,
                    1,
                    (i < note.length ? Math.map(i, 0, note.length, note.sHz, note.eHz) : note.eHz) + Math.sin(2 * Math.PI * (i / 1000) * Math.map(i / 2, 0, note.length, this.freLfo.startFrequency, this.freLfo.endFrequency)) * (i < note.length ? Math.map(i, 0, note.length, this.freLfo.startMult, this.freLfo.endMult) : Math.map(i, note.length, note.length + this.release, this.freLfo.endMult, 0)),
                    
                    (i + 1 < note.length ? Math.map(i + 1, 0, note.length, note.sHz, note.eHz) : note.eHz) + Math.sin(2 * Math.PI * ((i + 1) / 1000) * Math.map((i + 1) / 2, 0, note.length, this.freLfo.startFrequency, this.freLfo.endFrequency)) * ((i + 1) < note.length ? Math.map((i + 1), 0, note.length, this.freLfo.startMult, this.freLfo.endMult) : Math.map((i + 1), note.length, note.length + this.release, this.freLfo.endMult, 0)),
                    
                    Math.constrain(
                    (i < this.attack) ? Math.map(i, 0, this.attack, 0, this.startVol) : 
                        (i > note.length) ? Math.map(i, note.length, note.length + this.release, this.sustain, 0):
                            ((i < this.attack + this.decay) ? Math.map(i, this.attack, this.attack + this.decay, this.startVol, this.sustain) : 
                                this.sustain)
                        + Math.sin(2 * Math.PI * (i / 1000) * Math.map(i / 2, 0, note.length, this.volLfo.startFrequency, this.volLfo.endFrequency)) * Math.map(i, 0, note.length, this.volLfo.startMult, this.volLfo.endMult)
                    , 0, MAX_VOL) * (vol ? (vol / 1024) : 1),
                    
                    Math.constrain(
                    ((i + 1) < this.attack) ? Math.map((i + 1), 0, this.attack, 0, this.startVol) :
                        (i + 1 > note.length) ? Math.map((i + 1), note.length, note.length + this.release, this.sustain, 0) :
                            (((i + 1) < this.attack + this.decay) ? Math.map((i + 1), this.attack, this.attack + this.decay, this.startVol, this.sustain) :
                                this.sustain)
                            + Math.sin(2 * Math.PI * ((i + 1) / 1000) * Math.map((i + 1) / 2, 0, note.length, this.volLfo.startFrequency, this.volLfo.endFrequency)) * Math.map(i + 1, 0, note.length, this.volLfo.startMult, this.volLfo.endMult)
                    , 0, MAX_VOL) * (vol ? (vol / 1024) : 1)
                )

                // Prints Frequency LFO wave to console for testing
                /*pause(5)
                console.log(Math.sin(2 * Math.PI * (i / 1000) * Math.map(i/2, 0, note.length, this.freLfo.startFrequency, this.freLfo.endFrequency)))//*/
            }

            return ptr + 12 * note.length
        }
    }

    hasLfo() {
        return (this.volLfo && (this.volLfo.startMult + this.volLfo.endMult) && (this.volLfo.startFrequency + this.volLfo.endFrequency)) || (this.freLfo && (this.freLfo.startMult + this.freLfo.endMult) && (this.freLfo.startFrequency + this.freLfo.endFrequency))
    }
}

class note { // new note.track
    id: number
    static ids: number = 0
    selected: boolean = false
    length: number

    constructor(public track: track, public instrument: instrument, public beat: number, public sNote: number, public eNote: number, public sHz: number, public eHz: number, public steps: number) {
        this.id = note.ids
        this.length = steps * noteLength
        note.ids++
        this.insert()
    }

    insert() {
        if (this.track.notes.length == 0 || this.track.notes[this.track.notes.length - 1].beat <= this.beat) {
            this.track.notes.push(this)
            if (this.beat < step) this.track.note++
        } else {
            for (let i = 0; i < this.track.notes.length; i++) {
                if (this.track.notes[i].beat > this.beat) {
                    this.track.notes.insertAt(i, this)
                    if (this.beat < step) this.track.note++
                    break
                }
            }
        }
    }

    destroy() {
        for (let i = 0; i < this.track.notes.length; i++) {
            if (this.id == this.track.notes[i].id) {
                this.track.notes.removeAt(i)
                if (i < this.track.note) this.track.note--
                return
            }
        }
    }

    load() {
        
        let buf = (this.instrument.hasLfo()) ? Buffer.create((this.length + this.instrument.release) * 12) : Buffer.create(12 * 4)
        this.instrument.addToBuf(buf, 0, this, 1024)

        return buf
    }

    copy() {
        return new note(this.track, this.instrument, this.beat, this.sNote, this.eNote, this.sHz, this.eHz, this.steps)
    }
}

// One giant renderable. (My sanity decreases as the length of this function increases.)
scene.createRenderable(0, (target: Image) => { 
    
    const x = browserEvents.mouseX()
    const y = browserEvents.mouseY()

    target.drawLine(15, 0, 15, 120, 1) // instrument divider line

    let sy = iListScroll + 3
    
    // draw instrument icons
    hoverInst = -1
    for (let i = 0; i < currentSong.instruments.length; i++) { 
        if (x <= 15 && x >= 3 && y >= sy - 1 && y <= sy + 10) {
            target.drawImage(currentSong.instruments[i].icon, 5, sy)
            hoverInst = i
            if (curInst == i) target.drawRect(4, sy - 1, 11, 11, selectedInstBoxColor)
        } else {
            target.drawImage(currentSong.instruments[i].icon, 3, sy)
            if (curInst == i) target.drawRect(2, sy - 1, 11, 11, selectedInstBoxColor)
        }

        sy += 11
    }
    
    // draw create instrument indicator
    if (x <= 15 && x >= 3 && y >= sy - 0 && y <= sy + 9) { 
        target.drawTransparentImage(img`
            1 1 1 1 1 1 1 1 1
            1 . . . . . . . 1
            1 . . . 1 . . . 1
            1 . . . 1 . . . 1
            1 . 1 1 1 1 1 . 1
            1 . . . 1 . . . 1
            1 . . . 1 . . . 1
            1 . . . . . . . 1
            1 1 1 1 1 1 1 1 1
        `, 5, sy)
        hoverInst = -2
    } else {
        target.drawTransparentImage(img`
            1 1 1 1 1 1 1 1 1
            1 . . . . . . . 1
            1 . . . 1 . . . 1
            1 . . . 1 . . . 1
            1 . 1 1 1 1 1 . 1
            1 . . . 1 . . . 1
            1 . . . 1 . . . 1
            1 . . . . . . . 1
            1 1 1 1 1 1 1 1 1
        `, 3, sy)
    }
    
    // draw input boxes
    for (let i of input.thingys) {
        i.draw(target)
    }
    
    // draw instrument editor
    if (editingInstr != -1) { 
        if (!instNote) instNote = new note(currentSong.tracks[editingTrack], currentSong.instruments[editingInstr], 0, instNoteFre, instNoteFre, music.lookupFrequency(instNoteFre), music.lookupFrequency(instNoteFre), 10)

        target.drawRect(21, 5, 134, 60, 4)

        if (!instNoteNums) instNoteNums = instNote.load().toArray(NumberFormat.UInt16LE)
        
        let l = 0

        for (let i = 0; i < instNoteNums.length / 6; i++) { // draw instrument volume path
            
            if (((132 * ((l + instNoteNums[2 + i * 6]) / (instNote.length + instNote.instrument.release))) | 0) - ((132 * (l / (instNote.length + instNote.instrument.release))) | 0) > 1) { // draw line if horizontal gap between start and end of a note is greater than one pixel
                
                target.drawLine(22 + 132 * (l / (instNote.length + instNote.instrument.release)), 63 - (58 * instNoteNums[3 + i * 6] / 1024), 22 + 132 * ((l + instNoteNums[2 + i * 6]) / (instNote.length + instNote.instrument.release)), 63 - (58 * instNoteNums[4 + i * 6] / 1024), 1)
            
            } else target.setPixel(22 + 132 * (l / (instNote.length + instNote.instrument.release)), 63 - (58 * instNoteNums[3 + i * 6] / 1024), 1)
            
            l += instNoteNums[2 + i * 6]
        }

        target.setPixel(22 + 131, 63 - (58 * instNoteNums[4 + (instNoteNums.length / 6 - 1) * 6] / 1024), 1) // end volume 

        // draw lfo tab
        if (lfoMenuOpen) {
            target.drawLine(16, 65, 160, 65, 1)
            if (x > 74 && x < 94 && y > 66 && y < 77) {
                target.drawTransparentImage(img`
                    5 . . . 2 . . . 2 2 2 . . 2 2 . . . . 5
                    5 . . . 2 . . . 2 . . . 2 . . 2 . . . 5
                    5 . . . 2 . . . 2 2 2 . 2 . . 2 . . . 5
                    5 . . . 2 . . . 2 . . . 2 . . 2 . . . 5
                    5 . . . 2 2 2 . 2 . . . . 2 2 . . . . 5
                    5 . . . . . 5 5 . . . . 5 5 . . . . . 5
                    5 . . . . . . 5 5 . . 5 5 . . . . . . 5
                    5 . . . . . . . 5 5 5 5 . . . . . . . 5
                    5 . . . . . . . . 5 5 . . . . . . . . 5
                    . 5 . . . . . . . . . . . . . . . . 5 .
                    . . 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 . .
                `, 74, 66)
            } else {
                target.drawTransparentImage(img`
                    1 . . . 2 . . . 2 2 2 . . 2 2 . . . . 1
                    1 . . . 2 . . . 2 . . . 2 . . 2 . . . 1
                    1 . . . 2 . . . 2 2 2 . 2 . . 2 . . . 1
                    1 . . . 2 . . . 2 . . . 2 . . 2 . . . 1
                    1 . . . 2 2 2 . 2 . . . . 2 2 . . . . 1
                    1 . . . . . 1 1 . . . . 1 1 . . . . . 1
                    1 . . . . . . 1 1 . . 1 1 . . . . . . 1
                    1 . . . . . . . 1 1 1 1 . . . . . . . 1
                    1 . . . . . . . . 1 1 . . . . . . . . 1
                    . 1 . . . . . . . . . . . . . . . . 1 .
                    . . 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 . .
                `, 74, 66)
            }
        } else {
            if (x > 74 && x < 94 && y > 109) {
                target.drawTransparentImage(img`
                    . . 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 5 . .
                    . 5 . . . . . . . . . . . . . . . . 5 .
                    5 . . . . . . . . 5 5 . . . . . . . . 5
                    5 . . . . . . . 5 5 5 5 . . . . . . . 5
                    5 . . . . . . 5 5 . . 5 5 . . . . . . 5
                    5 . . . . . 5 5 . . . . 5 5 . . . . . 5
                    5 . . . 2 . . . 2 2 2 . . 2 2 . . . . 5
                    5 . . . 2 . . . 2 . . . 2 . . 2 . . . 5
                    5 . . . 2 . . . 2 2 2 . 2 . . 2 . . . 5
                    5 . . . 2 . . . 2 . . . 2 . . 2 . . . 5
                    5 . . . 2 2 2 . 2 . . . . 2 2 . . . . 5
                `, 74, 109)
            } else {
                target.drawTransparentImage(img`
                    . . 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 . .
                    . 1 . . . . . . . . . . . . . . . . 1 .
                    1 . . . . . . . . 1 1 . . . . . . . . 1
                    1 . . . . . . . 1 1 1 1 . . . . . . . 1
                    1 . . . . . . 1 1 . . 1 1 . . . . . . 1
                    1 . . . . . 1 1 . . . . 1 1 . . . . . 1
                    1 . . . 2 . . . 2 2 2 . . 2 2 . . . . 1
                    1 . . . 2 . . . 2 . . . 2 . . 2 . . . 1
                    1 . . . 2 . . . 2 2 2 . 2 . . 2 . . . 1
                    1 . . . 2 . . . 2 . . . 2 . . 2 . . . 1
                    1 . . . 2 2 2 . 2 . . . . 2 2 . . . . 1
                `, 74, 109)
            }
        }

        return
    }
    
    target.drawLine(16, 98, 160, 98, 1) // bottom editor line
    
    // draw note selector state icon
    switch (selectorState) { 
        case 1:
            target.drawImage(img`
                6 6 6 6 6
                6 6 6 6 6
                6 6 5 6 6
                6 6 6 6 6
                6 6 6 6 6
            `, 151, 111)
            break
        case 2:
            target.drawImage(img`
                8 8 8 8 8
                8 8 8 8 8
                8 8 7 8 8
                8 8 8 8 8
                8 8 8 8 8
            `, 151, 111)
    }
    target.drawTransparentImage(img`
        1 1 1 . . . .
        1 . . . . . .
        1 . . . . . .
        . . . . . . .
        . . . . . . 1
        . . . . . . 1
        . . . . 1 1 1
    `, 150, 110)

    // draw note selector box
    if (selectorState) target.fillRect(Math.constrain(selX, 16, 160), Math.min(selY, 97), selW - ((selX < 16) ? 16 - selX : 0), (selY + selH < 97) ? selH : 97 - selY, 4)
    
    if (currentSong.playing) { // song tracker line
        if (step + 17 - mScrollX > 15)
        target.drawLine(step + 17 - mScrollX, 0, step + 17 - mScrollX, 97, 4)
    }
    
    if (x > 17 && y < 97) { // render mouse position dot / lines
        target.drawLine(16, y, 160, y, 3)
        target.drawLine(x, 0, x, 97, 3)
        target.setPixel(x, y, 5)
    }

    for (let i = 0; i < 145; i++) { // render measure dots
        if (!((i + mScrollX) % currentSong.measureLength)) {
            target.setPixel(i + 17, 97, 1)
        } else if (!((i + mScrollX) % currentSong.measureDiv)) {
            target.setPixel(i + 17, 97, 4)
        }
    }

    if (editingTrack != -1) {

        for (let i = 0; i < currentSong.tracks.length; i++) { // render notes
            
            for (let n of currentSong.tracks[i].notes) {
                if (n.instrument.id == (hoverInst != -1 ? hoverInst : curInst)) continue
                if (n.beat + (n.length / noteLength) - mScrollX >= 0 && n.beat - mScrollX < 143 + mScrollX) {
                    if (n.length / noteLength > 1) {
                        target.drawLine((n.beat - mScrollX > -1) ? n.beat - mScrollX + 17 : 16, 119 - n.sNote + -23, n.beat + 17 - mScrollX + (n.length / noteLength - 1), 119 - n.eNote + -23, noteLineColor)
                    }
                    if (n.beat - mScrollX >= -1) target.setPixel(n.beat + 17 - mScrollX, 119 - n.sNote + -23, noteColor)
                }
            }
        }

        if (hoverInst != -1 || curInst != -1) // render highlighted notes
            for (let n of currentSong.tracks[editingTrack].notes) {
                if (n.instrument.id != (hoverInst != -1 ? hoverInst : curInst)) continue
                if (n.beat + (n.length / noteLength) - mScrollX >= 0 && n.beat - mScrollX < 143 + mScrollX) {
                    if (n.length / noteLength > 1) {
                        target.drawLine((n.beat - mScrollX > -1) ? n.beat - mScrollX + 17 : 16, 119 - n.sNote + -23, n.beat + 17 - mScrollX + (n.length / noteLength - 1), 119 - n.eNote + -23, selectedInstLineColor)
                    }
                    if (n.beat - mScrollX >= -1) target.setPixel(n.beat + 17 - mScrollX, 119 - n.sNote + -23, selectedInstColor)
                }
            }

        for (let i = 2; i < 87; i += 12) { // render octave dots
            target.setPixel(16, i, 1)
        }

        if (clickNote) { // render current editing note
            if (clickNote.beat - mScrollX >= 0 && clickNote.beat - mScrollX < 143 + mScrollX) {
                if (clickNote.steps > 1) {
                    target.drawLine(clickNote.beat + 17 - mScrollX, 119 - clickNote.sNote + -23, clickNote.beat + 17 - mScrollX + (clickNote.steps - 1), 119 - clickNote.eNote + -23, selectedInstLineColor)
                }
                target.setPixel(clickNote.beat + 17 - mScrollX, 119 - clickNote.sNote + -23, selectedInstColor)
            }
        }

    } else {
        let y = tScrollY
        for (let track of currentSong.tracks) {
            y += 16
            let track.renderPreview(target)
        }
    }
    


}) 

controller.B.onEvent(ControllerButtonEvent.Pressed, () => {
    if (!currentSong.playing) currentSong.play()
    else currentSong.playing = false
})

let looping = true
let step = -1

function playSong(song: song, start: number) {
    song.playing = true
    control.runInParallel(() => {
        step = 0

        let stillPlaying = 1

        while (stillPlaying && song.playing) {
            stillPlaying = 0

            for (let i of song.tracks) {
                if (i.note < i.notes.length) {

                    while (i.notes[i.note].beat < step) { // fixes errors due to notes being added while the song is playing
                        i.note++
                        if (i.note == i.notes.length) break
                    }

                    while (i.note < i.notes.length && i.notes[i.note].beat == step) {
                        playSound(0, i.notes[i.note].load())
                        i.note++
                    }

                    stillPlaying++
                }
            }

            step++
            if (!song.playing) stopPlaying()
            pause(song.noteLength)

            if (!stillPlaying && looping && song.playing) {
                
                
                while (step < song.length && song.playing) {
                    pause(noteLength)
                    step++
                }
                for (let i of song.tracks) i.note = 0
                step = 0
                stillPlaying = 1
            }
        }

        if (!song.playing) stopPlaying()

        for (let i of song.tracks) i.note = 0
        step = -1
        song.playing = false
    })
}

function openInstEditor() {
    if (hoverInst >= 0) {
        instNote = undefined
        instNoteNums = undefined
        input.clear()
        if (editingInstr == hoverInst) {
            editingInstr = -1
            lfoMenuOpen = false
            createMainInputs()
        } else {
            editingInstr = hoverInst
            lfoMenuOpen = false
            input.clear()
            createInstEditorInputs()
        }
    }
}

let noteLength = 60
initLoad()
//createMainInputs()