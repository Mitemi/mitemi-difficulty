Events.on(ClientLoadEvent, () => {
    Object.assign(Difficulty.casual, {
        enemyHealthMultiplier: 1.5,
        enemySpawnMultiplier: 3,
        waveTimeMultiplier: 0.5,
    });
    
    Object.assign(Difficulty.easy, {
        enemyHealthMultiplier: 2.5,
        enemySpawnMultiplier: 5,
        waveTimeMultiplier: 0.4,
    });
    
    Object.assign(Difficulty.normal, {
        enemyHealthMultiplier: 5,
        enemySpawnMultiplier: 7.5,
        waveTimeMultiplier: 0.3,
    });
    
    Object.assign(Difficulty.hard, {
        enemyHealthMultiplier: 10,
        enemySpawnMultiplier: 10,
        waveTimeMultiplier: 0.5,
    });
    
    Object.assign(Difficulty.eradication, {
        enemyHealthMultiplier: 100,
        enemySpawnMultiplier: 100,
        waveTimeMultiplier: 0.5,
    });
});