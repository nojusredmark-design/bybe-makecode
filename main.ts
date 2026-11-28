/**
 * Bytebeat for MakeCode Arcade
 */
//% color="#e6c200" weight=100 icon="\uf001" block="Bytebeat"
namespace bytebeat {

    let playing = false;
    let t = 0;
    let rate = 8000;
    let expr = "(t>>7|t|t>>6)";

    /**
     * Set bytebeat-formelen
     */
    //% block="set formel $formel"
    //% formel.defl="(t>>7|t|t>>6)"
    export function setFormel(formel: string): void {
        expr = formel;
    }

    /**
     * Set sample rate (hertz)
     */
    //% block="set sample rate $hertz"
    //% hertz.defl=8000
    export function setRate(hertz: number): void {
        rate = hertz;
    }

    /**
     * Start bytebeat
     */
    //% block="start bytebeat"
    export function start(): void {
        if (playing) return;
        playing = true;
        t = 0;
        control.inBackground(function () {
            while (playing) {
                let v = 0;
                try {
                    v = eval(expr);
                } catch (e) {
                    v = 0;
                }
                v = v & 255;
                // gjer om 0-255 til frekvens 100-2000 Hz
                let freq = 100 + (v / 255) * 1900;
                music.playTone(freq, 20);
                t += 1;
            }
        });
    }

    /**
     * Stopp bytebeat
     */
    //% block="stopp bytebeat"
    export function stopp(): void {
        playing = false;
        music.stopAllSounds();
    }
}

