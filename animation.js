// キャラとエネミーをlostした時のアニメーション
function lostCharacterAnimation(element, direction, gameSpeed) {
    const animation = element.animate(
        [
            {
                transform: 'translate(0px, 0px) rotate(0deg)',
                opacity: 1
            },
            {
                transform: `translate(${25 * direction}px, -30px) rotate(${30 * direction}deg)`,
                opacity: 0.6
            },
            {
                transform: `translate(${60 * direction}px, -10px) rotate(${45 * direction}deg)`,
                opacity: 0.1
            },
        ],
        {
            duration: 400,
            easing: 'ease-out',
        }
    )

    // アニメーションが終了したとき
    animation.onfinish = () => {
        element.remove();
    }

    animation.playbackRate = gameSpeed;
}

// アニメーションtype: 'shockWave'を持っているキャラ
function shockWaveAnimation(attacker, characterLayer, gameSpeed) {
    // 表示要素作成
    // 着弾時のエフェクト
    const effectElement = document.createElement('img');
    effectElement.src = attacker.attackMotion.image.effect;
    // 場所の調整用
    effectElement.style.position = 'absolute';
    // 特性['areaAttack']の攻撃範囲
    effectElement.style.width = `${attacker.attackMotion.size}px`;
    effectElement.style.bottom = `${85 + (attacker.attackMotion.offsetY ?? 0)}px`;

    if (attacker.fast > 0) {
        // 味方の表示
        effectElement.style.left = `${attacker.x + attacker.layer.width + attacker.attackArea.min + (attacker.attackMotion.offsetX ?? 0)}px`;
    } else {
        // 敵の表示
        effectElement.style.left = `${attacker.x - attacker.attackArea.max - (attacker.attackMotion.offsetX ?? 0)}px`;
    }
    characterLayer.appendChild(effectElement);

    const animation = effectElement.animate(
        [
            { opacity: 0.8 },
            { opacity: 1 },
            { opacity: 0.8 },
            { opacity: 0.5 },
            { opacity: 0 }
        ],
        {
            duration: attacker.attackMotion.duration,
            easing: 'ease-out'
        }
    );

    animation.onfinish = () => {
        effectElement.remove();
    }
    animation.playbackRate = gameSpeed;
}

// アニメーションtype: 'impact'を持っているキャラ
function impactAnimation(attacker, characterLayer, gameSpeed) {
    // 表示要素作成
    // 着弾時のエフェクト
    const impactElement = document.createElement('img');
    impactElement.src = attacker.attackMotion.image.effect;
    // 場所の調整用
    impactElement.style.position = 'absolute';
    // 見た目の表示位置
    impactElement.style.width = `${attacker.attackMotion.size}px`;
    impactElement.style.bottom = `${85 + (attacker.attackMotion.offsetY ?? 0)}px`;

    if (attacker.fast > 0) {
        // 味方の表示
        impactElement.style.left = `${attacker.x + attacker.layer.width + attacker.atkRange + (attacker.attackMotion.offsetX ?? 0)}px`;
    } else {
        // 敵の表示
        impactElement.style.left = `${attacker.x - attacker.atkRange - (attacker.attackMotion.offsetX ?? 0)}px`;
    }

    // 要素を親へ追加
    characterLayer.appendChild(impactElement);

    const animation = impactElement.animate(
        [
            { opacity: 0.8 },
            { opacity: 1 },
            { opacity: 0.8 },
            { opacity: 0.5 },
            { opacity: 0 },
        ],
        {
            duration: attacker.attackMotion.duration,
            easing: 'ease-out',
        },
    );

    animation.onfinish = () => {
        impactElement.remove();
    }

    animation.playbackRate = gameSpeed;
}

// アニメーションtype: 'musicNote'を持っているキャラ
function musicNoteAnimation(attacker, characterLayer, gameSpeed) {
    // 表示要素作成
    // 着弾時のエフェクト
    const musicNoteElement = document.createElement('img');
    musicNoteElement.src = attacker.attackMotion.image.effect;
    // 場所の調整用
    musicNoteElement.style.position = 'absolute';
    // 見た目の表示位置
    musicNoteElement.style.width = `${attacker.attackMotion.size}px`;
    musicNoteElement.style.bottom = `${85 + (attacker.attackMotion.offsetY ?? 0)}px`;

    if (attacker.fast > 0) {
        // 味方の表示
        musicNoteElement.style.left = `${attacker.x + attacker.layer.width + attacker.atkRange + (attacker.attackMotion.offsetX ?? 0)}px`;
    } else {
        // 敵の表示
        musicNoteElement.style.left = `${attacker.x - attacker.atkRange - (attacker.attackMotion.offsetX ?? 0)}px`
    }

    // 親要素へ追加
    characterLayer.appendChild(musicNoteElement);

    const animation = musicNoteElement.animate(
        [
            {
                transform: 'translateY(-10px) rotate(-15deg)',
                opacity: 0.5,
            },
            {
                transform: 'translateY(-20px) rotate(15deg)',
                opacity: 0.8,
            },
            {
                transform: 'translateY(-10px) rotate(-15deg)',
                opacity: 1,
            },
            {
                transform: 'translateY(-15px) rotate(0deg)',
                opacity: 0.8,
            },
            {
                transform: 'translateY(-20px) rotate(0deg)',
                opacity: 0,
            },
        ],
        {
            duration: attacker.attackMotion.duration,
            easing: 'linear',
        },
    );

    animation.onfinish = () => {
        musicNoteElement.remove();
    }

    animation.playbackRate = gameSpeed;
}

// アニメーションtype: 'projectile'を持っているキャラ
function projectileAnimation(attacker, characterLayer, gameSpeed, enemyX, playerX) {
    // 表示要素作成
    // 着弾時のエフェクト
    const projectileElement = document.createElement('img');
    projectileElement.src = attacker.attackMotion.image.effect;
    // 場所の調整用
    projectileElement.style.position = 'absolute';
    // 見た目の表示位置
    projectileElement.style.width = `${attacker.attackMotion.size}px`;

    // 座標計算の変数
    let startX;
    const startY = 85 + attacker.y + attacker.layer.height / 2 + (attacker.attackMotion.offsetY ?? 0);
    // 着弾地点
    const target = attacker.findTarget();
    let endX;
    let endY;

    // 発射地点の座標計算
    if (attacker.fast > 0) {
        // 座標
        startX = attacker.x + attacker.layer.width + (attacker.attackMotion.offsetX ?? 0);
    } else {
        startX = attacker.x - (attacker.attackMotion.offsetX ?? 0);
    }

    // 着弾地点の座標計算
    // ターゲットが空でなければ
    if (target !== undefined) {
        endX = target.x + target.layer.width / 2;
        endY = target.y + 85 + target.layer.height / 2;
    } else {
        if (attacker.fast > 0) {
            endX = enemyX;
            endY = 150;
        } else {
            endX = playerX;
            endY = 150;
        }
    }

    // 発射位置
    projectileElement.style.left = `${startX}px`;
    projectileElement.style.bottom = `${startY}px`;

    characterLayer.appendChild(projectileElement);

    // 発射距離
    const distanceX = endX - startX;
    const distanceY = startY - endY;

    // 角度の計算
    const angle = Math.atan2(distanceY, distanceX);
    const angleDeg = angle * 180 / Math.PI;

    const animation = projectileElement.animate(
        [
            { transform: `translate(0px, 0px) rotate(${angleDeg}deg)` },
            { transform: `translate(${distanceX}px, ${distanceY}px) rotate(${angleDeg}deg)` },
        ],
        {
            duration: attacker.attackMotion.duration,
            easing: 'linear',
        },
    );

    animation.onfinish = () => {
        projectileElement.remove();
    }
    animation.playbackRate = gameSpeed;
}

// アニメーションtype: 'diveAttack'を持っているキャラ
function diveAttackAnimation(attacker, gameSpeed, enemyX, playerX) {
    // 自身の移動攻撃の為、新しい要素の作成は不要
    // キャラクター要素のDOM要素の取得
    const diveElement = attacker.character;
    const target = attacker.findTarget();
    // 座標計算の変数
    const startX = attacker.x + attacker.layer.width / 2;
    const startY = attacker.y + 85 + attacker.layer.height / 2;
    // 着弾地点
    let endX;
    let endY;

    // 攻撃対象がキャラか砦か
    if (target !== undefined) {
        endX = target.x + target.layer.width / 2;
        endY = target.y + 85 + target.layer.height / 2;
    } else {
        if (attacker.fast > 0) {
            endX = enemyX;
        } else {
            endX = playerX;
        }
        endY = 150;
    }

    // 発射地点から着弾地点までの距離
    const distanceX = endX - startX;
    const distanceY = startY - endY;
    // 角度の計算
    // const angle = Math.atan2(distanceY, distanceX);
    // const angleDeg = angle * 180 / Math.PI;

    const animation = diveElement.animate(
        [
            { transform: 'translate(0px, 0px)' },
            { transform: `translate(${distanceX}px, ${distanceY}px)` },
            { transform: 'translate(0px, 0px)' },
        ],
        {
            duration: attacker.attackMotion.duration,
            easing: 'linear',
        }
    );

    animation.playbackRate = gameSpeed;
    attacker.moveAttack = animation;
}

// アニメーションtype: 'arrowRain'を持っているキャラ
function arrowRainAnimation(attacker, characterLayer, gameSpeed, enemyX, playerX) {
    // 表示要素作成
    // 着弾時のエフェクト
    const arrowRainElement = document.createElement('img');
    // const damageElement = document.createElement('div');
    arrowRainElement.src = attacker.attackMotion.image.effect;
    // 場所の調整用
    arrowRainElement.style.position = 'absolute';
    // 見た目の表示位置
    arrowRainElement.style.width = `${attacker.attackMotion.size}px`;
    // ダメージエリアの幅
    // damageElement.style.width = `${attacker.attackArea.max - attacker.attackArea.min}px`;

    // 矢が降る範囲
    let areaStartX;
    let areaEndX;

    // 発射地点
    const startX = attacker.x + attacker.layer.width + (attacker.attackMotion.offsetX ?? 0);
    const startY = 85 + attacker.y + attacker.layer.height / 2 + (attacker.attackMotion.offsetY ?? 0);
    // 着弾地点
    const endY = 85;
    // 着弾させるエネミーを選ぶ
    const target = attacker.findTarget();

    // ターゲットに攻撃対象がいなければ
    // エネミーか砦で分岐する
    if (target !== undefined) {
        areaStartX = attacker.x + attacker.layer.width + attacker.attackArea.min;
        areaEndX = attacker.x + attacker.layer.width + attacker.attackArea.max;
    } else {
        areaStartX = enemyX;
        areaEndX = enemyX + (attacker.attackArea.max - attacker.attackArea.min);
    }

    // 攻撃開始位置
    arrowRainElement.style.left = `${startX}px`;
    arrowRainElement.style.bottom = `${startY}px`;

    characterLayer.appendChild(arrowRainElement);

    // 上空への移動距離
    const riseX = 100;
    const riseY = - attacker.attackMotion.riseHeight;
    // 角度の計算
    const angle = Math.atan2(riseY, riseX);
    const angleDeg = angle * 180 / Math.PI;

    const animation = arrowRainElement.animate(
        [
            { transform: `translate(0px, 0px) rotate(${angleDeg}deg)` },
            { transform: `translate(${riseX}px, ${riseY}px) rotate(${angleDeg}deg)` },
        ],
        {
            duration: attacker.attackMotion.riseDuration,
            easing: 'ease-out',
        }
    );

    animation.playbackRate = gameSpeed;

    animation.onfinish = () => {
        arrowRainElement.remove();

        // 複数の矢を生成
        for (let i = 0; i < attacker.attackMotion.arrowCount; i++) {
            // 矢の落下位置をランダムにする
            // 屋の落下タイミングをランダムにする
            const randomArrow = Math.floor(Math.random() * (areaEndX - areaStartX) + areaStartX);
            const randomFall = Math.floor(Math.random() * 400);
            // 矢の表示用要素
            const fallArrowElement = document.createElement('img');
            fallArrowElement.src = `${attacker.attackMotion.image.effect}`;
            fallArrowElement.style.position = 'absolute';
            // 矢のサイズ
            fallArrowElement.style.width = `${attacker.attackMotion.size}px`;

            // 上空打ち上げ削除後の落下初期位置
            fallArrowElement.style.left = `${randomArrow}px`;
            fallArrowElement.style.bottom = `${endY + attacker.attackMotion.fallHeight}px`;

            characterLayer.appendChild(fallArrowElement);

            // 落下の方法
            const fallY = attacker.attackMotion.fallHeight;

            const fallAnimation = fallArrowElement.animate(
                [
                    { transform: 'translateY(0) rotate(90deg)' },
                    { transform: `translateY(${fallY}px) rotate(90deg)` },
                ],
                {
                    duration: attacker.attackMotion.fallDuration,
                    delay: randomFall,
                    easing: 'linear',
                }
            );

            fallAnimation.onfinish = () => {
                if (!arrowRainElement.isConnected) return;
                fallArrowElement.remove();
            }

            fallAnimation.playbackRate = gameSpeed;
        }
    }
}


export {
    lostCharacterAnimation,
    shockWaveAnimation,
    impactAnimation,
    musicNoteAnimation,
    projectileAnimation,
    diveAttackAnimation,
    arrowRainAnimation,
}

// キャラの攻撃時のアニメーション
// attackAnimation() {
//     this.moveAttack = this.character.animate(
//         [
//             { transform: 'translateX(0px)' },
//             { transform: `translateX(${this.attackX}px)` },
//             { transform: 'translateX(0px)' }
//         ],
//         {
//             duration: 200,
//         },
//     )
//     this.moveAttack.playbackRate = gameSpeed;
// }