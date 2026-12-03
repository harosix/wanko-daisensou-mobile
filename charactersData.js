export const characterVariation = {
    wanko: {
        // 基本情報
        name: 'わんこ', // 主人公
        image: './images/players/wanko.webp',
        rarity: 'N',
        isGacha: false,

        // 基本ステータス
        maxHp: 5,
        atk: 1,
        atkFast: 1000,
        rangeValue: 0,
        fast: 0.5,
        coolTime: 2000,
        cost: 100,

        // 描画関連
        y: -5,
        size: 60,
        layer: {
            width: 60,
            height: 60,
        },

        // 特性関連
        trait: ['mainCharacter'],
        // 成長関連
        status: {
            hpUpMagnification: 0.8,
            atkUpLvInterval: 10,
        }
    },

    kumada: {
        // 基本情報
        name: 'くま田さん',
        image: './images/players/kumaWan.webp',
        rarity: 'N',
        isGacha: true,

        // 基本ステータス
        maxHp: 10,
        atk: 2,
        atkFast: 1300,
        rangeValue: 0,
        fast: 0.3,
        coolTime: 4000,
        cost: 200,

        // 描画関連
        y: -5,
        size: 85,
        layer: {
            width: 85,
            height: 85,
        },

        // 特性関連
        trait: [],

        // 成長関連
        status: {
            hpUpMagnification: 0.9,
            atkUpLvInterval: 3,
        }
    },

    kamekiti: {
        // 基本情報
        name: 'かめ吉くん',
        image: './images/players/kameWan.webp',
        rarity: 'N',
        isGacha: true,

        // 基本ステータス
        maxHp: 15,
        atk: 1,
        atkFast: 2000,
        rangeValue: 0,
        fast: 0.3,
        coolTime: 3000,
        cost: 150,

        // 描画関連
        y: -22,
        size: 90,
        layer: {
            width: 90,
            height: 90,
        },

        // 特性関連
        trait: ['damageReduction'],
        buff: {
            damageReduction: {
                reductionRate: 40,
            },
        },

        // 成長関連
        status: {
            hpUpMagnification: 1.5,
            atkUpLvInterval: 15,
        }
    },

    usami: {
        // 基本情報
        name: 'うさ美ちゃん',
        image: './images/players/usaWan.webp',
        rarity: 'N',
        isGacha: true,

        // 基本ステータス
        maxHp: 3,
        atk: 1,
        atkFast: 700,
        rangeValue: 0,
        fast: 0.7,
        coolTime: 2000,
        cost: 100,

        // 描画関連
        y: -5,
        size: 60,
        layer: {
            width: 60,
            height: 60,
        },

        // 特性関連
        trait: [],

        // 成長関連
        status: {
            hpUpMagnification: 0.6,
            atkUpLvInterval: 10,
        }
    },

    narikinWan: {
        // 基本情報
        name: '成金ワン',
        image: './images/players/narikinWan.webp',
        rarity: 'R',
        isGacha: true,

        // 基本ステータス
        maxHp: 3,
        atk: 1,
        atkFast: 1400,
        rangeValue: 0,
        fast: 0.5,
        coolTime: 2000,
        cost: 150,

        // 描画関連
        y: -12,
        size: 75,
        layer: {
            width: 75,
            height: 75,
        },

        // 特性関連
        // このキャラをロストするとお金をドロップする
        trait: ['goldUp'],
        buff: {
            goldUp: {
                goldMultiValue: 1.2,
            }
        },

        // 成長関連
        status: {
            hpUpMagnification: 0.8,
            atkUpLvInterval: 10,
        }
    },

    wanKB48: {
        // 基本情報
        name: 'わんKB48',
        image: './images/players/wanKB48.webp',
        rarity: 'R',
        isGacha: true,

        // 基本ステータス
        maxHp: 5,
        atk: 1,
        atkFast: 950,
        rangeValue: 10,
        fast: 0.4,
        coolTime: 3000,
        cost: 300,

        // 描画関連
        y: -5,
        size: 55,
        layer: {
            width: 55,
            height: 55,
        },

        // 特性関連
        // 攻撃時一定確率で動きを止める
        trait: ['stopAttack', 'longRange'],
        attackMotion: {
            type: 'musicNote',
            image: {
                effect: './images/attackMotions/musicNote.webp',
            },
            delay: 100,
            duration: 500,
            size: 70,
            offsetX: 0,
            offsetY: 20,
        },
        deBuff: {
            stopAttack: {
                duration: 1000,
                probability: 20,
            },
        },

        // 成長関連
        status: {
            hpUpMagnification: 0.7,
            atkUpLvInterval: 6,
        }
    },

    kirikiriWan: {
        // 基本情報
        name: 'キリキリワン',
        image: './images/players/kirikiriWan.webp',
        rarity: 'R',
        isGacha: true,

        // 基本ステータス
        maxHp: 6,
        atk: 1,
        atkFast: 1200,
        rangeValue: 20,
        fast: 0.5,
        coolTime: 3000,
        cost: 350,

        // 描画関連
        y: -5,
        size: 120,
        layer: {
            width: 120,
            height: 120,
        },

        // 特性関連
        // ちょっとだけ遠距離攻撃のアタッカー
        trait: ['longRange'],
        attackMotion: {
            type: 'impact',
            image: {
                effect: './images/attackMotions/impact.webp',
            },
            delay: 100,
            duration: 300,
            size: 80,
            offsetX: -20,
            offsetY: 20,
        },

        // 成長関連
        status: {
            hpUpMagnification: 0.6,
            atkUpLvInterval: 6,
        }
    },

    herikopuWan: {
        // 基本情報
        name: 'ヘリコプワン',
        image: './images/players/herikopuWan.webp',
        rarity: 'SR',
        isGacha: true,

        // 基本ステータス
        maxHp: 20,
        atk: 1,
        atkFast: 850,
        rangeValue: 50,
        fast: 0.5,
        coolTime: 6000,
        cost: 500,

        // 描画関連
        y: 40,
        size: 100,
        layer: {
            width: 100,
            height: 100,
        },

        // 特性関連
        trait: ['longRange'],
        attackMotion: {
            type: 'projectile',
            image: {
                effect: './images/attackMotions/missile.webp',
            },
            delay: 100,
            duration: 300,
            size: 60,
            offsetX: 0,
            offsetY: -27,
        },

        // 成長関連
        status: {
            hpUpMagnification: 0.9,
            atkUpLvInterval: 5,
        }
    },

    paoWanWan: {
        // 基本情報
        name: 'パオわんわん',
        image: './images/players/paoWanWan.webp',
        rarity: 'SR',
        isGacha: true,

        // 基本ステータス
        maxHp: 30,
        atk: 2,
        atkFast: 3000,
        rangeValue: 0,
        fast: 0.3,
        coolTime: 8000,
        cost: 550,

        // 描画関連
        y: -20,
        size: 150,
        layer: {
            width: 150,
            height: 150,
        },
        // 特性関連
        trait: ['areaAttack'],
        attackArea: {
            min: 0,
            max: 30,
        },
        // 攻撃モーション
        attackMotion: {
            type: 'shockWave',
            image: {
                effect: './images/attackMotions/shockWave.webp',
            },
            delay: 300,
            duration: 600,
            size: 150,
            offsetX: -30,
            offsetY: -10,
        },
        // 成長関連
        status: {
            hpUpMagnification: 0.8,
            atkUpLvInterval: 4,
        }
    },

    arutemis: {
        // 基本情報
        name: 'アルテミス',
        image: './images/players/arutemis.webp',
        rarity: 'SSR',
        isGacha: true,

        // 基本ステータス
        maxHp: 40,
        atk: 15,
        atkFast: 4000,
        rangeValue: 60,
        fast: 0.5,
        coolTime: 20000,
        cost: 900,

        // 描画関連
        y: -15,
        size: 120,
        layer: {
            width: 120,
            height: 120,
        },
        // 攻撃モーション
        attackMotion: {
            type: 'arrowRain',
            image: {
                effect: './images/attackMotions/arrow.webp',
            },
            // delay: 800,
            // duration: 800,
            size: 80,
            offsetX: -100,
            offsetY: 0,

            effectDelay: 100,
            delay: 2500,
            duration: 2400,

            // 矢の雨専用
            arrowCount: 8,
            riseDuration: 1500,
            fallDuration: 1000,
            riseHeight: 300,
            fallHeight: 250,
        },

        // 特性関連
        trait: ['areaAttack', 'longRange', 'knockBack'],
        attackArea: {
            min: 90,
            max: 190,
        },
        deBuff: {
            knockBack: {
                distance: 80,
                probability: 100,
            },
        },

        // 成長関連
        status: {
            hpUpMagnification: 1,
            atkUpLvInterval: 2,
        }
    }
};

// プレイヤー 子クラス
// class Player extends Character {
//     constructor(name, image, maxHp, atk, atkFast, atkRange, fast, trait, attackArea, x, y, size, layer, cost, buff, deBuff, plus) {
//         super(name, image, maxHp, atk, atkFast, atkRange, fast, trait, attackArea, x, y, size, layer);
//         this.cost = cost;
//         this.buff = buff ?? {};
//         this.deBuff = deBuff ?? {};
//         // 攻撃モーションのx値
//         this.attackX = 10;
//         this.plus = plus;
//     }