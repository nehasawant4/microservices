## Simple backend server

- Start the server:

```bash
npm start
```

- Call the GET API:

```bash
curl -i http://localhost:3000/
```

Expected response body:

```text
Green
```

Notes:
- Set a custom port with `PORT=4000 npm start`.
- The same response is also available at `/color`.


