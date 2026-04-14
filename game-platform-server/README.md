# Game Platform Server

Spring Boot 3 单体游戏平台后端（WebSocket + 匹配 + 房间 + 插件机制）

## 启动
JDK 17

```bash
mvn clean package
java -jar target/game-platform-server-1.0.0.jar
```

## WebSocket连接
ws://localhost:8080/ws/game?uid=1

## 消息格式
```json
{
  "gameId": 1,
  "cmd": "MATCH_JOIN",
  "data": {}
}
```

## gameId
- 1 斗地主
