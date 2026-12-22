# 🗄️ Modelo de Datos (Cloud Firestore)

La persistencia en **Cloud Firestore** se estructura en tres colecciones principales:

## Colección `users`

```json
{
  "uid": "user_123456",
  "name": "Ana Garcia",
  "email": "ana@example.com",
  "createdAt": "2026-11-27T10:00:00Z"
}
```

## Colección `projects`

```json
{
  "id": "proj_987654",
  "name": "Website Redesign",
  "description": "Prototype and development of the new interface",
  "ownerId": "user_123456"
}
```

## Colección `tasks`

```json
{
  "id": "task_1732100001",
  "projectId": "proj_987654",
  "title": "Prepare UXPin prototype",
  "description": "Define the main interface sections",
  "status": "pending",
  "order": "a0",
  "priority": "medium",
  "dueDate": "2026-12-15",
  "createdAt": "2026-11-27T10:05:00Z",
  "updatedAt": "2026-11-27T10:05:00Z"
}
```
