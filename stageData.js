export const stageVariation = {
    stage1: {
        id: 1,
        stageMaxHp: 1000,
        stageHp: 1000,
        enemyWaves: [
            { key: 'snake', count: 6, interval: 5000 },
        ],
        clearResult: {
            gold: 40,
            ticketDropRate: 20,
            firstClearReward: {
                gold: 50,
                tickets: 1,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage1.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm1.mp3',
            }
        },
    },
    stage2: {
        id: 2,
        stageMaxHp: 1500,
        stageHp: 1500,
        enemyWaves: [
            { key: 'snake', count: 4, interval: 5000 },
            { key: 'nezmi', count: 6, interval: 5000 },
        ],
        clearResult: {
            gold: 70,
            ticketDropRate: 20,
            firstClearReward: {
                gold: 50,
                tickets: 1,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage1.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm1.mp3',
            }
        },
    },
    stage3: {
        id: 3,
        stageMaxHp: 2000,
        stageHp: 2000,
        enemyWaves: [
            { key: 'snake', count: 2, interval: 3000 },
            { key: 'nezmi', count: 8, interval: 4000 },
            { key: 'haiena', count: 5, interval: 5000 },
        ],
        clearResult: {
            gold: 100,
            ticketDropRate: 20,
            firstClearReward: {
                gold: 50,
                tickets: 2,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage1.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm1.mp3',
            }
        },
    },
    stage4: {
        id: 4,
        stageMaxHp: 2500,
        stageHp: 2500,
        enemyWaves: [
            { key: 'haiena', count: 12, interval: 5000 },
            { key: 'kobura', count: 3, interval: 4000 },
        ],
        clearResult: {
            gold: 200,
            ticketDropRate: 25,
            firstClearReward: {
                gold: 100,
                tickets: 1,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage2.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm1.mp3',
            }
        },
    },
    stage5: {
        id: 5,
        stageMaxHp: 3000,
        stageHp: 3000,
        enemyWaves: [
            { key: 'haiena', count: 5, interval: 5000 },
            { key: 'kobura', count: 10, interval: 5000 },
            { key: 'saru', count: 5, interval: 5000 },
        ],
        clearResult: {
            gold: 250,
            ticketDropRate: 30,
            firstClearReward: {
                gold: 100,
                tickets: 1,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage2.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm1.mp3',
            }
        },
    },
    stage6: {
        id: 6,
        stageMaxHp: 5000,
        stageHp: 5000,
        bossKnockBack: 150,
        enemyWaves: [
            { key: 'kobura', count: 10, interval: 5500 },
            { key: 'saru', count: 5, interval: 5500 },
            { key: 'kani', count: 5, interval: 4000 },
        ],
        bossWaves: [
            { key: 'kingWani', count: 1, hpRate: 30 },
        ],
        clearResult: {
            gold: 350,
            ticketDropRate: 35,
            firstClearReward: {
                gold: 150,
                tickets: 3,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage2.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm1.mp3',
                bossBgm: './bgm/battle/bossBgm1.mp3',
            }
        },
    },
    stage7: {
        id: 7,
        stageMaxHp: 5000,
        stageHp: 5000,
        enemyWaves: [
            [
                { key: 'haiena', count: 8, interval: 6500 },

            ],
            [
                { key: 'saru', count: 5, interval: 12000 },
            ],
            [
                { key: 'snake', count: 10, interval: 5000 },
                { key: 'washi', count: 5, interval: 5000 },
            ],
        ],
        clearResult: {
            gold: 300,
            ticketDropRate: 30,
            firstClearReward: {
                gold: 150,
                tickets: 1,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage3.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm2.mp3',
            }
        },
    },
    stage8: {
        id: 8,
        stageMaxHp: 5500,
        stageHp: 5500,
        enemyWaves: [
            [
                { key: 'kobura', count: 7, interval: 5500 },
                { key: 'inoshishi', count: 8, interval: 8000 },
            ],
            [
                { key: 'kuma', count: 4, interval: 9000, startAfter: 'kobura' },
            ],
        ],
        clearResult: {
            gold: 350,
            ticketDropRate: 30,
            firstClearReward: {
                gold: 200,
                tickets: 2,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage3.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm2.mp3',
            }
        },
    },
    stage9: {
        id: 9,
        stageMaxHp: 6000,
        stageHp: 6000,
        bossKnockBack: 150,
        enemyWaves: [
            [
                { key: 'inoshishi', count: 10, interval: 7000 },
            ],
            [
                { key: 'washi', count: 6, interval: 14000 },
            ],
            [
                { key: 'kuma', count: 5, interval: 10000 },
            ],
        ],
        bossWaves: [
            { key: 'kingGorira', count: 1, hpRate: 30 },
        ],
        clearResult: {
            gold: 600,
            ticketDropRate: 40,
            firstClearReward: {
                gold: 300,
                tickets: 3,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage3.webp',
                groundImage: './images/backgrounds/battleField/ground/ground1.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm2.mp3',
                bossBgm: './bgm/battle/bossBgm1.mp3',
            }
        },
    },
    stage10: {
        id: 10,
        stageMaxHp: 6500,
        stageHp: 6500,
        enemyWaves: [
            [
                { key: 'inoshishi', count: 5, interval: 6500 },
                { key: 'plant', count: 5, interval: 6000 },
                { key: 'plant', count: 6, interval: 10000 },
            ],
            [
                { key: 'kuma', count: 3, interval: 12000 },
                { key: 'kuma', count: 3, interval: 16500 },
            ],
        ],
        clearResult: {
            gold: 650,
            ticketDropRate: 30,
            firstClearReward: {
                gold: 700,
                tickets: 1,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage4.webp',
                groundImage: './images/backgrounds/battleField/ground/ground2.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm3.mp3',
            }
        },
    },
    stage11: {
        id: 11,
        stageMaxHp: 7000,
        stageHp: 7000,
        enemyWaves: [
            [
                { key: 'treant', count: 4, interval: 12000 },
            ],
            [
                { key: 'plant', count: 7, interval: 7500 },
                { key: 'inoshishi', count: 4, interval: 7000 },
            ],
            [
                { key: 'washi', count: 3, interval: 15000 },
            ],
        ],
        clearResult: {
            gold: 650,
            ticketDropRate: 35,
            firstClearReward: {
                gold: 750,
                tickets: 2,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage4.webp',
                groundImage: './images/backgrounds/battleField/ground/ground2.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm3.mp3',
            }
        },
    },
    stage12: {
        id: 12,
        stageMaxHp: 8000,
        stageHp: 8000,
        bossKnockBack: 150,
        enemyWaves: [
            [
                { key: 'inoshishi', count: 5, interval: 7000 },
                { key: 'plant', count: 6, interval: 7500 },
                { key: 'inoshishi', count: 3, interval: 6500 },
            ],
            [
                { key: 'treant', count: 4, interval: 14000 },
            ],
            [
                { key: 'koumori', count: 4, interval: 15000 },
            ],
            [
                { key: 'kuma', count: 3, interval: 11000, startAfter: 'treant' },
            ],
        ],
        bossWaves: [
            { key: 'kingKumo', count: 1, hpRate: 30 },
        ],
        clearResult: {
            gold: 700,
            ticketDropRate: 45,
            firstClearReward: {
                gold: 800,
                tickets: 4,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage4.webp',
                groundImage: './images/backgrounds/battleField/ground/ground2.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm3.mp3',
                bossBgm: './bgm/battle/bossBgm1.mp3',
            }
        },
    },
    stage13: {
        id: 13,
        stageMaxHp: 8500,
        stageHp: 8500,
        enemyWaves: [
            [
                { key: 'garagarahebi', count: 8, interval: 6000 },
                { key: 'garagarahebi', count: 5, interval: 4500 },
            ],
            [
                { key: 'hagetaka', count: 6, interval: 11000 },
            ],
        ],
        clearResult: {
            gold: 750,
            ticketDropRate: 35,
            firstClearReward: {
                gold: 1000,
                tickets: 1,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage5.webp',
                groundImage: './images/backgrounds/battleField/ground/ground3.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm4.mp3',
            }
        },
    },
    stage14: {
        id: 14,
        stageMaxHp: 8500,
        stageHp: 8500,
        enemyWaves: [
            [
                { key: 'garagarahebi', count: 8, interval: 6000 },
                { key: 'sasori', count: 4, interval: 8000 },
            ],
            [
                { key: 'hagetaka', count: 6, interval: 11000 },
            ],
            [
                { key: 'sasori', count: 5, interval: 9000, startAfter: 'garagarahebi' },
            ],
        ],
        clearResult: {
            gold: 800,
            ticketDropRate: 35,
            firstClearReward: {
                gold: 1000,
                tickets: 2,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage5.webp',
                groundImage: './images/backgrounds/battleField/ground/ground3.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm4.mp3',
            }
        },
    },
    stage15: {
        id: 15,
        stageMaxHp: 9000,
        stageHp: 9000,
        bossKnockBack: 200,
        enemyWaves: [
            [
                { key: 'garagarahebi', count: 7, interval: 6500 },
                { key: 'sasori', count: 3, interval: 9000 },
            ],
            [
                { key: 'hagetaka', count: 5, interval: 13000 },
            ],
            [
                { key: 'otokage', count: 4, interval: 12000 },
            ],
            [
                { key: 'sasori', count: 3, interval: 9500, startAfter: 'otokage' },
                { key: 'garagarahebi', count: 3, interval: 5000 },
            ],
        ],
        bossWaves: [
            { key: 'kingTora', count: 1, hpRate: 30 },
        ],
        clearResult: {
            gold: 850,
            ticketDropRate: 47,
            firstClearReward: {
                gold: 1200,
                tickets: 5,
            },
            items: [
                { key: 'dogStone', count: 1 },
            ],
        },
        stageProperty: {
            image: {
                backImage: './images/backgrounds/battleField/back/stage5.webp',
                groundImage: './images/backgrounds/battleField/ground/ground3.webp',
            },
            bgm: {
                stageBgm: './bgm/battle/battleBgm4.mp3',
                bossBgm: './bgm/battle/bossBgm1.mp3',
            }
        },
    },
};
