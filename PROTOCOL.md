# Log Sync protocol 1.0

Envelope: protocol=`logsync`, version=`1.0`, nonempty transaction_id, records array (1–500). Each record has target=`strength`, operation=`upsert`, nonempty id, type, data. IDs must be unique within a packet for each target. Dates are valid YYYY-MM-DD strings.

| type | data fields besides date |
|---|---|
| workout | exercise, type (`PT` or `개인`), either positive minutes or nonnegative weight and positive integer reps/sets; optional note |
| bodyweight | numeric weight in kg, >0 and <=500 |
| nutrition | meal (`아침`, `점심`, `저녁`, `간식`), nonempty food |
| daily | status (`rest`, `training`, `unknown`), optional fatigue (``, `양호`, `피곤함`, `매우 피곤함`), optional integer soreness 0–10 |
| recovery / coaching | nonempty note |

Existing IDs update or skip identical data. Daily and bodyweight are keyed by date; nutrition by date and meal. Matching legacy records without IDs can be linked. Transaction IDs are validated but not persisted as a deduplication ledger. Validation is staged before confirmation; cross-adapter atomicity is not guaranteed.

Synthetic example:
```json
{"protocol":"logsync","version":"1.0","transaction_id":"example","records":[{"target":"strength","type":"workout","operation":"upsert","id":"example-01","data":{"date":"2000-01-01","exercise":"Example","type":"개인","weight":10,"reps":5,"sets":1}}]}
```
