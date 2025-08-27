db = db.getSiblingDB('planner'); // planner DB 선택 (없으면 자동 생성)

db.createUser({
    user: "planner_user",
    pwd: "planner_pass",
    roles: [
        { role: "readWrite", db: "planner" }
    ]
});
