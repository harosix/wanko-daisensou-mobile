// ============================================================
// スマホ対応用の補助処理
// ・ゲームの処理（座標・当たり判定・お金など）には一切触れません
// ・PCでは何もしないか、今までと同じ動きになるようにしています
// ============================================================

// ------------------------------------------------------------
// 画面の向きが変わったときに、戦闘画面の縮小率を計算しなおす
// ※iPhoneなどでは、向きが変わった直後は画面サイズが古いままのことがあるので、
//   少し時間をおいてもう一度計算します
// ------------------------------------------------------------
function setupOrientationResize(resizeFn) {
    const rerun = () => {
        resizeFn();
        setTimeout(resizeFn, 250);
        setTimeout(resizeFn, 600);
    };

    window.addEventListener('orientationchange', rerun);

    // スマホのアドレスバーが出たり消えたりして、見えている範囲が変わったとき
    if (window.visualViewport) {
        window.visualViewport.addEventListener('resize', resizeFn);
    }
}

// ------------------------------------------------------------
// iPhone / iPad では audio.volume が効かない（常に最大音量になる）ので、
// iPhone / iPad のときだけ Web Audio を通して音量を調整する
// ※PCやAndroidでは何もしません（今までどおり audio.volume が使われます）
// 使い方: setupIOSVolume([[titleBgm, 0.3], [resultBgm, 0.1]]);
// ------------------------------------------------------------
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

function setupIOSVolume(audioVolumePairs) {
    if (!isIOS) return;

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    const audioContext = new AudioContextClass();

    audioVolumePairs.forEach(([audio, volume]) => {
        try {
            const source = audioContext.createMediaElementSource(audio);
            const gain = audioContext.createGain();
            gain.gain.value = volume;
            source.connect(gain).connect(audioContext.destination);
        } catch (error) {
            // うまくいかなかった場合は、何もしない（今までどおりの音量で鳴る）
        }
    });

    // iPhoneは画面に触れるまで音を出せないので、最初に触れたときに音を出せる状態にする
    const unlockAudio = () => {
        if (audioContext.state !== 'running') {
            audioContext.resume();
        }
    };
    ['pointerdown', 'touchend', 'click'].forEach((type) => {
        document.addEventListener(type, unlockAudio, { capture: true, passive: true });
    });
}

export {
    setupOrientationResize,
    setupIOSVolume,
}
