let recentClick = 0
let allKeysEnabled = false
let isShiftHeld = false
function enableAllKeys() {
    if (!allKeysEnabled) {
        allKeysEnabled = true
        /*control.onEvent(6870, 37, () => { // arrows
            recentClick = 37
        })
        control.onEvent(6870, 38, () => {
            recentClick = 38
        })
        control.onEvent(6870, 39, () => {
            recentClick = 39
        })
        control.onEvent(6870, 40, () => {
            recentClick = 40
        })*/
        control.onEvent(6870, 48, () => { // numbers
            recentClick = 48
            click()
        })
        control.onEvent(6870, 49, () => {
            recentClick = 49
            click()
        })
        control.onEvent(6870, 50, () => {
            recentClick = 50
            click()
        })
        control.onEvent(6870, 51, () => {
            recentClick = 51
            click()
        })
        control.onEvent(6870, 52, () => {
            recentClick = 52
            click()
        })
        control.onEvent(6870, 53, () => {
            recentClick = 53
            click()
        })
        control.onEvent(6870, 54, () => {
            recentClick = 54
            click()
        })
        control.onEvent(6870, 55, () => {
            recentClick = 55
            click()
        })
        control.onEvent(6870, 56, () => {
            recentClick = 56
            click()
        })
        control.onEvent(6870, 57, () => {
            recentClick = 57
            click()
        })
        /*control.onEvent(6870, 65, () => { // letters
            recentClick = 65
        })
        control.onEvent(6870, 66, () => {
            recentClick = 66
        })*/
        control.onEvent(6870, 67, () => { // C
            copy()
        })
        /*
        control.onEvent(6870, 68, () => {
            recentClick = 68
        })
        control.onEvent(6870, 69, () => {
            recentClick = 69
        })
        control.onEvent(6870, 70, () => {
            recentClick = 70
        })
        control.onEvent(6870, 71, () => {
            recentClick = 71
        })
        control.onEvent(6870, 72, () => {
            recentClick = 72
        })
        control.onEvent(6870, 73, () => {
            recentClick = 73
        })
        control.onEvent(6870, 74, () => {
            recentClick = 74
        })
        control.onEvent(6870, 75, () => {
            recentClick = 75
        })
        control.onEvent(6870, 76, () => {
            recentClick = 76
        })
        control.onEvent(6870, 77, () => {
            recentClick = 77
        })
        control.onEvent(6870, 78, () => {
            recentClick = 78
        })
        control.onEvent(6870, 79, () => {
            recentClick = 79
        })
        control.onEvent(6870, 80, () => {
            recentClick = 80
        })
        control.onEvent(6870, 81, () => {
            recentClick = 81
        })
        control.onEvent(6870, 82, () => {
            recentClick = 82
        })
        control.onEvent(6870, 83, () => {
            recentClick = 83
        })
        control.onEvent(6870, 84, () => {
            recentClick = 84
        })
        control.onEvent(6870, 85, () => {
            recentClick = 85
        })*/
        control.onEvent(6870, 86, () => { // V
            paste()
        })/*
        control.onEvent(6870, 87, () => {
            recentClick = 87
        })
        control.onEvent(6870, 88, () => {
            recentClick = 88
        })
        control.onEvent(6870, 89, () => {
            recentClick = 89
        })
        control.onEvent(6870, 90, () => {
            recentClick = 90
        })
        control.onEvent(6870, 187, () => { // other
            recentClick = 187
        })*/
        control.onEvent(6870, 189, () => { // dash
            recentClick = 189
            click()
        })/*
        control.onEvent(6870, 186, () => {
            recentClick = 186
        })
        control.onEvent(6870, 222, () => {
            recentClick = 222
        })
        control.onEvent(6870, 219, () => {
            recentClick = 219
        })
        control.onEvent(6870, 221, () => {
            recentClick = 221
        })
        control.onEvent(6870, 220, () => {
            recentClick = 220
        })
        control.onEvent(6870, 32, () => {
            recentClick = 32
        })
        control.onEvent(6870, 188, () => {
            recentClick = 188
        })
        control.onEvent(6870, 190, () => {
            recentClick = 190
        })
        control.onEvent(6870, 191, () => {
            recentClick = 191
        })
        control.onEvent(6870, 33, () => {
            recentClick = 33
        })
        control.onEvent(6870, 9, () => {
            recentClick = 9
        })
        control.onEvent(6870, 91, () => {
            recentClick = 91
        })
        control.onEvent(6870, 18, () => {
            recentClick = 18
        })
        control.onEvent(6870, 34, () => {
            recentClick = 34
        })
        control.onEvent(6870, 35, () => {
            recentClick = 35
        })
        control.onEvent(6870, 36, () => {
            recentClick = 36
        })*/
        control.onEvent(6870, 16, () => { // pressed
            //recentClick = 16
            isShiftHeld = true
        })
        control.onEvent(6871, 16, () => { // released
            //recentClick = 16
            isShiftHeld = false
        })
        /*control.onEvent(6870, 1016, () => {
            recentClick = 1016
            //game.splash("shift2")
        })*/
        /*control.onEvent(6870, 1016, () => {
            recentClick = 1016
        })
        control.onEvent(6870, 1017, () => {
            recentClick = 1017
        })
        control.onEvent(6870, 1018, () => {
            recentClick = 1018
        })
        control.onEvent(6870, 1019, () => {
            recentClick = 1019
        })
        control.onEvent(6870, 20, () => {
            recentClick = 20
        })*/
    }
}
enum Key {
    Zero = 48,
    One = 49,
    Two = 50,
    Three = 51,
    Four = 52,
    Five = 53,
    Six = 54,
    Seven = 55,
    Eight = 56,
    Nine = 57,
    BackTick = 192,
    Hyphen = 189,
    Equals = 187,
    Q = 81,
    W = 87,
    E = 69,
    R = 82,
    T = 84,
    Y = 89,
    U = 85,
    I = 73,
    O = 79,
    P = 80,
    OpenBracket = 219,
    CloseBracket = 221,
    BackSlash = 220,
    A = 65,
    S = 83,
    D = 68,
    F = 70,
    G = 71,
    H = 72,
    Space = 32,
    PageUp = 33,
    J = 74,
    K = 75,
    L = 76,
    SemiColon = 186,
    Apostrophe = 222,
    Z = 90,
    X = 88,
    C = 67,
    V = 86,
    B = 66,
    N = 78,
    M = 77,
    Comma = 188,
    Period = 190,
    ForwardSlash = 191,
    Shift = 16,
    Enter = 13,
    CapsLock = 20,
    Tab = 9,
    Control = 17,
    Meta = 91,
    Alt = 18,
    ArrowUp = 38,
    ArrowDown = 40,
    ArrowLeft = 37,
    ArrowRight = 39,
    PageDown = 34,
    End = 35,
    Home = 36,
    LeftShift = 1016,
    RightShift = 1017,
    LeftControl = 1018,
    RightControl = 1019,
    Backspace = 8,
    Delete = 46,
}
function keyToString(key: Key) {
    switch (key) {
        case Key.Q:
            return "Q";
        case Key.W:
            return "W";
        case Key.E:
            return "E";
        case Key.R:
            return "R";
        case Key.T:
            return "T";
        case Key.Y:
            return "Y";
        case Key.U:
            return "U";
        case Key.I:
            return "I";
        case Key.O:
            return "O";
        case Key.P:
            return "P";
        case Key.OpenBracket:
            return "[";
        case Key.CloseBracket:
            return "]";
        case Key.BackSlash:
            return "\\";
        case Key.A:
            return "A";
        case Key.S:
            return "S";
        case Key.D:
            return "D";
        case Key.F:
            return "F";
        case Key.G:
            return "G";
        case Key.H:
            return "H";
        case Key.Space:
            return "Space";
        case Key.PageUp:
            return "PageUp";
        case Key.J:
            return "J";
        case Key.K:
            return "K";
        case Key.L:
            return "L";
        case Key.SemiColon:
            return ";";
        case Key.Apostrophe:
            return "'";
        case Key.Z:
            return "Z";
        case Key.X:
            return "X";
        case Key.C:
            return "C";
        case Key.V:
            return "V";
        case Key.B:
            return "B";
        case Key.N:
            return "N";
        case Key.M:
            return "M";
        case Key.Comma:
            return ",";
        case Key.Period:
            return ".";
        case Key.ForwardSlash:
            return "/";
        case Key.Shift:
            return "Shift";
        case Key.Enter:
            return "Enter";
        case Key.CapsLock:
            return "CapsLock";
        case Key.Tab:
            return "Tab";
        case Key.Control:
            return "Ctrl";
        case Key.Meta:
            return "Meta";
        case Key.Alt:
            return "Alt";
        case Key.ArrowUp:
            return "ArrowUp";
        case Key.ArrowDown:
            return "Down";
        case Key.ArrowLeft:
            return "Left";
        case Key.ArrowRight:
            return "Right";
        case Key.PageDown:
            return "PgDown";
        case Key.End:
            return "End";
        case Key.Home:
            return "Home";
        case Key.Zero:
            return "0";
        case Key.One:
            return "1";
        case Key.Two:
            return "2";
        case Key.Three:
            return "3";
        case Key.Four:
            return "4";
        case Key.Five:
            return "5";
        case Key.Six:
            return "6";
        case Key.Seven:
            return "7";
        case Key.Eight:
            return "8";
        case Key.Nine:
            return "9";
        case Key.BackTick:
            return "`";
        case Key.Hyphen:
            return "-";
        case Key.Equals:
            return "=";
        case Key.LeftShift:
            return "LShift";
        case Key.RightShift:
            return "RShift";
        case Key.LeftControl:
            return "LCtrl";
        case Key.RightControl:
            return "RCtrl";
        case Key.Backspace:
            return "Backspace";
        case Key.Delete:
            return "Delete";
    }
}
/*
Zero = 48,
One = 49,
Two = 50,
Three = 51,
Four = 52,
Five = 53,
Six = 54,
Seven = 55,
Eight = 56,
Nine = 57,
BackTick = 192,
Hyphen = 189,
Equals = 187,
Q = 81,
W = 87,
E = 69,
R = 82,
T = 84,
Y = 89,
U = 85,
I = 73,
O = 79,
P = 80,
OpenBracket = 219,
CloseBracket = 221,
BackSlash = 220,
A = 65,
S = 83,
D = 68,
F = 70,
G = 71,
H = 72,
Space = 32,
PageUp = 33,
J = 74,
K = 75,
L = 76,
SemiColon = 186,
Apostrophe = 222,
Z = 90,
X = 88,
C = 67,
V = 86,
B = 66,
N = 78,
M = 77,
Comma = 188,
Period = 190,
ForwardSlash = 191,
Shift = 16,
Enter = 13,
CapsLock = 20,
Tab = 9,
Control = 17,
Meta = 91,
Alt = 18,
ArrowUp = 38,
ArrowDown = 40,
ArrowLeft = 37,
ArrowRight = 39,
PageDown = 34,
End = 35,
Home = 36,
LeftShift = 1016,
RightShift = 1017,
LeftControl = 1018,
RightControl = 1019,
Backspace = 8,
Delete = 46
*/