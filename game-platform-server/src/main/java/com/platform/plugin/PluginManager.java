package com.platform.plugin;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
public class PluginManager {

    private final Map<Integer, GamePlugin> pluginMap = new HashMap<>();

    @Autowired
    public PluginManager(List<GamePlugin> plugins) {
        for (GamePlugin plugin : plugins) {
            pluginMap.put(plugin.gameId(), plugin);
        }
    }

    public GamePlugin get(int gameId) {
        return pluginMap.get(gameId);
    }
}
