// 特性['goldUp']を持っているキャラ用
function goldUp(target) {
    let dropMoney = 0;
    // ロストしたキャラクターに特性goldUpがあった場合
    if (target.trait.includes('goldUp')) {
        dropMoney = target.cost * target.buff.goldUp.goldMultiValue;
    }
    return dropMoney;
}

// 特性['damageReduction']を持っているキャラ用
function damageReduction(attacker, target) {
    if (target.trait.includes('damageReduction')) {
        return attacker.atk * (1 - target.buff.damageReduction.reductionRate / 100);
    }
    return attacker.atk;
}

// 特性['stopAttack']を持っているキャラ用
function stopAttack(attacker, target) {
    // アタッカーに特性stopAttackがあった場合
    if (attacker.trait.includes('stopAttack')) {
        const probability = attacker.deBuff.stopAttack.probability;
        const randomValue = Math.floor(Math.random() * 100);
        // 20%の確率で発動する条件
        if (randomValue < probability && target.statusEffects.deBuff.stop <= 0) {
            target.statusEffects.deBuff.stop = attacker.deBuff.stopAttack.duration;
            target.activeStatusEffects.push({ select: 'deBuff', key: 'stop' });
        }
    }
}

// 特性['slowAttack']を持っているキャラ用
function slowAttack(attacker, target) {
    if (attacker.trait.includes('slowAttack')) {
        const probability = attacker.deBuff.slowAttack.probability;
        const randomValue = Math.floor(Math.random() * 100);
        if (randomValue < probability && target.statusEffects.deBuff.slowAttack.remainingTime <= 0) {
            target.statusEffects.deBuff.slowAttack.remainingTime = attacker.deBuff.slowAttack.duration;
            target.statusEffects.deBuff.slowAttack.atkFastMultiplier = attacker.deBuff.slowAttack.atkFastMultiplier;
            target.activeStatusEffects.push({ select: 'deBuff', key: 'slowAttack' });
        }
    }
}

// 特性['areaAttack']を持っているキャラ
function areaAttack(attacker, target) {
    // キャラのレイヤー右側からみた、攻撃範囲の最小値と最大値と
    // エネミーのレイヤ左からみた攻撃範囲の最小値と最大値
    let attackStart = null;
    let attackEnd = null;
    if (attacker.fast > 0) {
        // キャラのレイヤーの右側
        const attackerRight = attacker.x + attacker.layer.width;
        attackStart = attackerRight + attacker.attackArea.min;
        attackEnd = attackerRight + attacker.attackArea.max;
    } else {
        attackStart = attacker.x - attacker.attackArea.max;
        attackEnd = attacker.x - attacker.attackArea.min;
    }

    // 攻撃対象のレイヤーの右側 ※左はtarget.x
    const targetRight = target.x + target.layer.width;

    // 攻撃範囲内に敵がいた場合の分岐
    if (attackStart <= targetRight && attackEnd >= target.x) {
        return true;
    } else {
        return false;
    }

}

// 特性['knockBack']を持っているキャラ
function knockBack(attacker, target) {
    if (attacker.trait.includes('knockBack')) {
        const random = Math.floor(Math.random() * 100);
        if (random < attacker.deBuff.knockBack.probability) {
            // キャラの進行速度が+であればプレイヤー、-であればエネミー
            if (attacker.fast > 0) {
                target.x = Math.min(target.x + attacker.deBuff.knockBack.distance, 1200 - target.layer.width);
            } else {
                target.x = Math.max(target.x - attacker.deBuff.knockBack.distance, 0);
            }
        }
    }
}

// 別ファイルへの引継ぎ
export {
    goldUp,
    damageReduction,
    stopAttack,
    slowAttack,
    areaAttack,
    knockBack,
}