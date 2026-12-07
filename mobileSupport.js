// ============================================================
// スマホ対応用の補助処理
// ・ゲームの処理（座標・当たり判定・お金・出撃など）には一切触れません
// ・PC（マウスで操作する端末）では何もしません
// ============================================================

// ------------------------------------------------------------
// スマホ・タブレット（指で操作する端末）かどうか
// ※この判定がtrueのときだけ、<html>に is-touch クラスを付けて
//   style.css の一番下にあるスマホ用の見た目に切り替えます
// ------------------------------------------------------------
const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

if (isTouchDevice) {
    document.documentElement.classList.add('is-touch');
}

// ------------------------------------------------------------
// 戦闘画面のスマホ用レイアウト
// フィールドの中にあったボタンや情報欄を、フィールドの外（画面の上下）に移動します。
// ※要素を「移動」するだけなので、ボタンに付いているクリック処理やIDはそのままです
//
//   ┌─────────────────────────────┐
//   │ 味方HP・所持金      フィールド（拡大）     敵HP・リタイア │ ← m-battle-stage
//   ├─────────────────────────────┤
//   │ スキル・速度UP │ 出撃ボタン×5 │ 倍速・AUTO       │ ← m-battle-bar
//   └─────────────────────────────┘
// ------------------------------------------------------------
function createBox(className) {
    const box = document.createElement('div');
    box.className = className;
    return box;
}

function setupMobileBattleLayout() {
    if (!isTouchDevice) return;

    const battleScreen = document.getElementById('battleScreen');
    const container = battleScreen.querySelector('.game-container');
    const battleField = document.getElementById('battleField');

    // フィールドを置く場所（この中でフィールドをできるだけ大きく表示する）
    const stage = createBox('m-battle-stage');
    battleScreen.insertBefore(stage, container);
    stage.appendChild(container);

    // 左上：味方拠点HP・所持金
    const hudLeft = createBox('m-hud m-hud-left');
    hudLeft.appendChild(battleField.querySelector('.player-info-group'));

    // 右上：敵拠点HP・リタイアボタン
    const hudRight = createBox('m-hud m-hud-right');
    hudRight.appendChild(battleField.querySelector('.enemy-info-box'));
    hudRight.appendChild(document.getElementById('restartBtn'));

    // メッセージはフィールドの上に重ねて表示
    stage.append(hudLeft, hudRight, container.querySelector('.message-area'));

    // 画面下：操作ボタンのバー
    const bar = createBox('m-battle-bar');
    const barRight = createBox('m-battle-bar-right');
    barRight.append(document.getElementById('gameSpeedBtn'), document.getElementById('autoBtn'));
    bar.append(battleField.querySelector('.upgrade-panel'), battleField.querySelector('.control-panel'), barRight);
    battleScreen.appendChild(bar);

    // 勝敗のポップアップは、縮小されない画面全体の上に出す
    battleScreen.appendChild(document.getElementById('resultOverlay'));
}

setupMobileBattleLayout();

// ------------------------------------------------------------
// 戦闘画面の縮小率を計算するための、スマホ用の表示範囲
// PCでは null を返す（今までどおりの計算になる）
// ------------------------------------------------------------
function getMobileBattleArea() {
    if (!isTouchDevice) return null;

    const stage = document.querySelector('.m-battle-stage');
    const container = document.querySelector('#battleScreen .game-container');
    if (!stage || !container) return null;

    return {
        width: stage.clientWidth,
        height: stage.clientHeight,
        containerWidth: container.offsetWidth,
        containerHeight: container.offsetHeight,
    };
}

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
    getMobileBattleArea,
    setupOrientationResize,
    setupIOSVolume,
}
