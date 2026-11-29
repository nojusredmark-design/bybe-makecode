/**
 * Bytebeat for MakeCode Arcade
 */
//% color="#e6c200" weight=100 icon="\uf001" block="Bytebeat"
namespace bytebeat {

    let playing = false
    let t = 0
    let rate = 8000
    let mode = 0
    let toneLen = 20

    /**
     * Set sample rate (hertz)
     */
    //% block="set sample rate $hertz"
    //% hertz.defl=8000
    export function setRate(hertz: number): void {
        rate = hertz
    }

    /**
     * Set kor lang kvar tone er (millisekund)
     */
    //% block="set tonelengd $ms ms"
    //% ms.defl=20
    export function setToneLength(ms: number): void {
        toneLen = ms
    }

    /**
     * Vel formel
     */
    //% block="vel formel $n"
    //% n.defl=0
    export function setFormel(n: number): void {
        mode = n
    }

    function regn(tt: number): number {
        let v = 0
        if (mode == 0) {
            v = (tt >> 7 | tt | tt >> 6)
        } else if (mode == 1) {
            v = (tt * (tt >> 5 | tt >> 8))
        } else if (mode == 2) {
            v = (tt >> 4 | tt >> 6) * tt
        } else {
            v = (tt >> 7 | tt | tt >> 6) + 4 * (tt & tt >> 13 | tt >> 8)
        }
        return v & 255
    }

    /**
     * Start bytebeat
     */
    //% block="start bytebeat"
    export function start(): void {
        if (playing) return
        playing = true
        t = 0
        control.inBackground(function () {
            while (playing) {
                let v = regn(t)
                let freq = 100 + (v / 255) * 1900
                music.playTone(freq, toneLen)
                t += 1
            }
        })
    }

    /**
     * Stopp bytebeat
     */
    //% block="stopp bytebeat"
    export function stopp(): void {
        playing = false
        music.stopAllSounds()
    }
}
