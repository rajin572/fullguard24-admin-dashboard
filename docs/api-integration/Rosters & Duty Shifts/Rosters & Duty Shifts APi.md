# Rosters & Duty Shifts

## Add new shift API: 1st image dekhe url api method body params sob add koro

Note: userId dile akbar e shift add er sathe sathe assign o hoye jabe. ar jodi userId na dei tahole blank shift create hobe. Ei api sudu ekta sift e create korte parbe.

## Update shift API: 2nd image dekhe url api method body params sob add koro

Note: userId dile akbar e shift update er sathe sathe assign o hoye jabe. ar jodi userId na dei tahole blank shift update hobe. Ei api sudu ekta sift e update korte parbe.

## add new shift bulk API: 3rd image dekhe url api method body params sob add koro

Note: ei ta diye bulk e shift create korte parbe. eidik e o caile user id dite parbe thik add update er motoi. bulk create korle sorboccho 90 days er shift eksathe bulk e create korte parbe

## bulk assign API: 4th image dekhe url api method body params sob add koro

## get shift list API: 5th image dekhe url api method body params sob add koro

### res: {

    "success": true,
    "status_code": 200,
    "message": "Community roster retrieved successfully.",
    "data": {
        "community_id": "1",
        "from": "2026-12-21 00:00:00",
        "to": "2026-12-27 23:59:59",
        "shifts": [
            {
                "id": 3,
                "community_id": 1,
                "user_id": null,
                "assigned_by": {
                    "id": 1,
                    "first_name": "Super",
                    "last_name": "Admin"
                },
                "designation": "Gate Guard",
                "assigned_tactical_post": "North Gate",
                "post_role": "primary",
                "shift_type": "day",
                "shift_label": "08:00 - 16:00",
                "shift_starts_at": "2026-12-01T08:00:00.000000Z",
                "shift_ends_at": "2026-12-25T23:59:59.000000Z",
                "status": "unfilled",
                "is_checked_in": false,
                "checked_in_at": null,
                "reassigned_from_user_id": null,
                "reassign_reason": null,
                "assigned_at": null,
                "created_at": "2026-12-24T13:37:31.000000Z",
                "updated_at": "2026-12-24T13:37:31.000000Z",
                "user": null,
                "reassigned_from_user": null
            },
            {
                "id": 2,
                "community_id": 1,
                "user_id": null,
                "assigned_by": {
                    "id": 1,
                    "first_name": "Super",
                    "last_name": "Admin"
                },
                "designation": "Gate Guard",
                "assigned_tactical_post": "North Gate",
                "post_role": "primary",
                "shift_type": "day",
                "shift_label": "08:00 - 16:00",
                "shift_starts_at": "2026-12-17T08:00:00.000000Z",
                "shift_ends_at": "2026-12-30T23:59:59.000000Z",
                "status": "unfilled",
                "is_checked_in": false,
                "checked_in_at": null,
                "reassigned_from_user_id": null,
                "reassign_reason": null,
                "assigned_at": null,
                "created_at": "2026-12-24T13:37:05.000000Z",
                "updated_at": "2026-12-24T13:37:05.000000Z",
                "user": null,
                "reassigned_from_user": null
            }
        ]
    }

}

note: Sudu Date dile oi specific date er ta dekhaibo naile from to dile range dore. ar community id must must must

## shift details API: 6th image dekhe url api method body params sob add koro

### Res:{

    "success": true,
    "status_code": 200,
    "message": "Shift details retrieved successfully.",
    "data": {
        "id": 2,
        "community_id": 1,
        "user_id": null,
        "assigned_by": {
            "id": 1,
            "first_name": "Super",
            "last_name": "Admin"
        },
        "designation": "Gate Guard",
        "assigned_tactical_post": "North Gate",
        "post_role": "primary",
        "shift_type": "day",
        "shift_label": "08:00 - 16:00",
        "shift_starts_at": "2026-12-17T08:00:00.000000Z",
        "shift_ends_at": "2026-12-30T23:59:59.000000Z",
        "status": "unfilled",
        "is_checked_in": false,
        "checked_in_at": null,
        "reassigned_from_user_id": null,
        "reassign_reason": null,
        "assigned_at": null,
        "created_at": "2026-12-24T13:37:05.000000Z",
        "updated_at": "2026-12-24T13:37:05.000000Z",
        "user": null,
        "community": {
            "id": 1,
            "name": "Phoenix Village Park 1",
            "gps_buffer_meters": 50,
            "boundary_polygon": [
                {
                    "lat": "23.765211",
                    "lng": "90.425841"
                },
                {
                    "lat": "23.765891",
                    "lng": "90.436121"
                },
                {
                    "lat": "23.758431",
                    "lng": "90.436951"
                }
            ]
        },
        "reassigned_from_user": null
    }

}

## shift unassign API: 7th image dekhe url api method body params sob add koro

## bulk shift unassign API: 8th image dekhe url api method body params sob add koro

## shift delete API: 9th image dekhe url api method body params sob add koro

# Overall Note: Design e onk kichu thakte pare onk kichu na thakte pare amar api onujayi tumi design update korba dorkar e add korba dorkar e badh diba. ar reasign er kaj ta koirro kintu

## add new Leave request API: 10th image dekhe url api method body params sob add koro (Accah eit api admin e hobe na eita niye kaj korar dorkar nai)

## update leave request API: 11th image dekhe url api method body params sob add koro (Accah eit api admin e hobe na eita niye kaj korar dorkar nai)

## get pending leave request count API: 12th image dekhe url api method body params sob add koro

### Res: {

    "success": true,
    "status_code": 200,
    "message": "Pending leave request count retrieved successfully.",
    "data": {
        "pending_count": 0
    }

}

## Leave review request API: 13th image dekhe url api method body params sob add koro

Note: Jodi approve kori tahole oi leave er date gula dore calander e niye jaba ar ektu border type kichu dekhaiba je ore un assign korte hobe karon oy to leave e ache client re shundor vabe message diba je ore unassign korte hobe ar reject e kichu korte hyvo na

## Leave request delete API: 14th image dekhe url api method body params sob add koro (Accah eit api admin e hobe na eita niye kaj korar dorkar nai)

## get all Leave request list API: 15th image dekhe url api method body params sob add koro

### Res: {

    "success": true,
    "status_code": 200,
    "message": "Leave requests retrieved successfully.",
    "data": {
        "current_page": 1,
        "data": [
            {
                "id": 1,
                "user_id": 1,
                "leave_type": "Sick Leave",
                "start_date": "2026-12-20T00:00:00.000000Z",
                "end_date": "2026-12-22T00:00:00.000000Z",
                "total_days": 2,
                "reason": "personal reason",
                "contact_during_leave": "01755805553",
                "attachments": null,
                "status": "pending",
                "reviewed_by": null,
                "reviewed_at": null,
                "review_note": null,
                "created_at": "2026-12-27T03:36:13.000000Z",
                "updated_at": "2026-12-27T03:36:13.000000Z",
                "user": {
                    "id": 1,
                    "first_name": "Super",
                    "last_name": "Admin",
                    "email": "admin@gmail.com",
                    "phone": null
                },
                "reviewer": null
            }
        ],
        "first_page_url": "http://34.51.74.47/api/v1/leave-requests?page=1",
        "from": 1,
        "last_page": 1,
        "last_page_url": "http://34.51.74.47/api/v1/leave-requests?page=1",
        "links": [
            {
                "url": null,
                "label": "&laquo; Previous",
                "page": null,
                "active": false
            },
            {
                "url": "http://34.51.74.47/api/v1/leave-requests?page=1",
                "label": "1",
                "page": 1,
                "active": true
            },
            {
                "url": null,
                "label": "Next &raquo;",
                "page": null,
                "active": false
            }
        ],
        "next_page_url": null,
        "path": "http://34.51.74.47/api/v1/leave-requests",
        "per_page": 10,
        "prev_page_url": null,
        "to": 1,
        "total": 1
    }

}

## Leave request details API: 16th image dekhe url api method body params sob add koro

### Res: {

    "success": true,
    "status_code": 200,
    "message": "Leave request details retrieved successfully.",
    "data": {
        "id": 1,
        "user_id": 1,
        "leave_type": "Sick Leave",
        "start_date": "2026-12-20T00:00:00.000000Z",
        "end_date": "2026-12-22T00:00:00.000000Z",
        "total_days": 2,
        "reason": "personal reason",
        "contact_during_leave": "01755805553",
        "attachments": null,
        "status": "pending",
        "reviewed_by": null,
        "reviewed_at": null,
        "review_note": null,
        "created_at": "2026-12-27T03:36:13.000000Z",
        "updated_at": "2026-12-27T03:36:13.000000Z",
        "user": {
            "id": 1,
            "first_name": "Super",
            "last_name": "Admin",
            "email": "admin@gmail.com",
            "phone": null
        },
        "reviewer": null
    }

}

#

## add new Overtime request API: 17th image dekhe url api method body params sob add koro (Accah eit api admin e hobe na eita niye kaj korar dorkar nai)

## update Overtime request API: 18th image dekhe url api method body params sob add koro (Accah eit api admin e hobe na eita niye kaj korar dorkar nai)

## get pending Overtime request count API: 192th image dekhe url api method body params sob add koro

### Res: {

    "success": true,
    "status_code": 200,
    "message": "Pending overtime request count retrieved successfully.",
    "data": {
        "pending_count": 1
    }

}

## Overtime review request API: 20th image dekhe url api method body params sob add koro

Note: Jodi approve kori tahole oi user er jonno update shift er bebosta korba leave er moto kore alada vabe redireect kore msg dekhaiya diba resolve e kichoi kora lagbe na jemn ashe omn e api hit korbe

## Overtime request delete API: 21th image dekhe url api method body params sob add koro (Accah eit api admin e hobe na eita niye kaj korar dorkar nai)

## get all Overtime request list API: 22th image dekhe url api method body params sob add koro

### res: {

    "success": true,
    "status_code": 200,
    "message": "Overtime requests retrieved successfully.",
    "data": {
        "current_page": 1,
        "data": [
            {
                "id": 1,
                "user_id": 1,
                "community_id": 1,
                "community_guard_id": null,
                "duty_type": "Overtime",
                "preferred_date": "2026-12-20T00:00:00.000000Z",
                "preferred_time": "08:30:00",
                "estimated_hours": "1.00",
                "end_time": "09:30:00",
                "reason": "personal reason",
                "attachments": null,
                "status": "pending",
                "reviewed_by": null,
                "reviewed_at": null,
                "review_note": null,
                "created_at": "2026-12-27T03:38:09.000000Z",
                "updated_at": "2026-12-27T03:38:09.000000Z",
                "user": {
                    "id": 1,
                    "first_name": "Super",
                    "last_name": "Admin",
                    "email": "admin@gmail.com",
                    "phone": null
                },
                "community": {
                    "id": 1,
                    "name": "Phoenix Village Park 1"
                },
                "reviewer": null
            }
        ],
        "first_page_url": "http://34.51.74.47/api/v1/overtime-requests?page=1",
        "from": 1,
        "last_page": 1,
        "last_page_url": "http://34.51.74.47/api/v1/overtime-requests?page=1",
        "links": [
            {
                "url": null,
                "label": "&laquo; Previous",
                "page": null,
                "active": false
            },
            {
                "url": "http://34.51.74.47/api/v1/overtime-requests?page=1",
                "label": "1",
                "page": 1,
                "active": true
            },
            {
                "url": null,
                "label": "Next &raquo;",
                "page": null,
                "active": false
            }
        ],
        "next_page_url": null,
        "path": "http://34.51.74.47/api/v1/overtime-requests",
        "per_page": 10,
        "prev_page_url": null,
        "to": 1,
        "total": 1
    }

}

## Overtime request details API: 23th image dekhe url api method body params sob add koro

### Res: {

    "success": true,
    "status_code": 200,
    "message": "Overtime request details retrieved successfully.",
    "data": {
        "id": 1,
        "user_id": 1,
        "community_id": 1,
        "community_guard_id": null,
        "duty_type": "Overtime",
        "preferred_date": "2026-12-20T00:00:00.000000Z",
        "preferred_time": "08:30:00",
        "estimated_hours": "1.00",
        "end_time": "09:30:00",
        "reason": "personal reason",
        "attachments": null,
        "status": "pending",
        "reviewed_by": null,
        "reviewed_at": null,
        "review_note": null,
        "created_at": "2026-12-27T03:38:09.000000Z",
        "updated_at": "2026-12-27T03:38:09.000000Z",
        "user": {
            "id": 1,
            "first_name": "Super",
            "last_name": "Admin",
            "email": "admin@gmail.com",
            "phone": null
        },
        "community": {
            "id": 1,
            "name": "Phoenix Village Park 1"
        },
        "reviewer": null
    }

}

---

# Image folder

All 23 screenshots are in `docs/api-integration/assets/rosters-duty-shifts/`. The number is the image number used in the headings above.

| Image | File                                                                                                     | Method | URL                                     | Body / params                                                                                                                                                                                 |
| ----- | -------------------------------------------------------------------------------------------------------- | ------ | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1     | [01-add-shift.png](../assets/rosters-duty-shifts/01-add-shift.png)                                       | POST   | `/v1/communities/roster`                | Body: `community_id`, `designation`, `assigned_tactical_post`, `post_role`, `shift_type` (day, night, evening, swing), `shift_label`, `shift_starts_at`, `shift_ends_at`, optional `user_id`  |
| 2     | [02-update-shift.png](../assets/rosters-duty-shifts/02-update-shift.png)                                 | POST   | `/v1/roster/{id}`                       | Body: `_method=PUT`, `user_id`, `designation`, `assigned_tactical_post`, `post_role`, `shift_type`, `shift_label`, `shift_starts_at`, `shift_ends_at`, `reassign_reason`                      |
| 3     | [03-add-shift-bulk.png](../assets/rosters-duty-shifts/03-add-shift-bulk.png)                             | POST   | `/v1/communities/roster/bulk`           | Body: `community_id`, `designation`, `assigned_tactical_post`, `post_role`, `shift_type`, `shift_label`, `start_date`, `end_date`, `start_time`, `end_time`, `off_days[]`, optional `user_id` |
| 4     | [04-bulk-assign-shifts.png](../assets/rosters-duty-shifts/04-bulk-assign-shifts.png)                     | POST   | `/v1/bulk-assign`                       | Body: `shift_ids[]`, `user_id`, `assigned_tactical_post`, optional `reassign_reason`                                                                                                          |
| 5     | [05-get-shift-list.png](../assets/rosters-duty-shifts/05-get-shift-list.png)                             | GET    | `/v1/communities/roster/list`           | Params: `community_id` (required), `view` (day, week, month), `status`, `date`, `from`, `to`                                                                                                  |
| 6     | [06-get-shift-details.png](../assets/rosters-duty-shifts/06-get-shift-details.png)                       | GET    | `/v1/communities/roaster/{id}`          | -                                                                                                                                                                                             |
| 7     | [07-unassign-shift.png](../assets/rosters-duty-shifts/07-unassign-shift.png)                             | PUT    | `/v1/communities/roaster/{id}/unassign` | -                                                                                                                                                                                             |
| 8     | [08-bulk-unassign-shifts.png](../assets/rosters-duty-shifts/08-bulk-unassign-shifts.png)                 | PUT    | `/v1/communities/roaster/bulk-unassign` | Params: `shift_ids[]`                                                                                                                                                                         |
| 9     | [09-delete-shift.png](../assets/rosters-duty-shifts/09-delete-shift.png)                                 | DELETE | `/v1/communities/roaster/{id}`          | -                                                                                                                                                                                             |
| 10    | [10-add-leave-request.png](../assets/rosters-duty-shifts/10-add-leave-request.png)                       | POST   | `/v1/leave-requests`                    | Body: `user_id`, `leave_type`, `start_date`, `end_date`, `total_days`, `reason`, `contact_during_leave`, optional `attachments[]`                                                             |
| 11    | [11-update-leave-request.png](../assets/rosters-duty-shifts/11-update-leave-request.png)                 | POST   | `/v1/leave-requests/{id}`               | Body not visible in the screenshot (Params tab is open)                                                                                                                                       |
| 12    | [12-get-leave-pending-count.png](../assets/rosters-duty-shifts/12-get-leave-pending-count.png)           | GET    | `/v1/leave-requests/pending-count`      | -                                                                                                                                                                                             |
| 13    | [13-review-leave-request.png](../assets/rosters-duty-shifts/13-review-leave-request.png)                 | POST   | `/v1/leave-requests/{id}/review`        | Body: `_method=PUT`, `status` (approved, rejected), `review_note`                                                                                                                             |
| 14    | [14-delete-leave-request.png](../assets/rosters-duty-shifts/14-delete-leave-request.png)                 | DELETE | `/v1/leave-requests/{id}`               | -                                                                                                                                                                                             |
| 15    | [15-get-leave-request-list.png](../assets/rosters-duty-shifts/15-get-leave-request-list.png)             | GET    | `/v1/leave-requests`                    | Params: `per_page`, `status` (approved, rejected, pending), `user_id`                                                                                                                         |
| 16    | [16-get-leave-request-details.png](../assets/rosters-duty-shifts/16-get-leave-request-details.png)       | GET    | `/v1/leave-requests/{id}`               | -                                                                                                                                                                                             |
| 17    | [17-add-overtime-request.png](../assets/rosters-duty-shifts/17-add-overtime-request.png)                 | POST   | `/v1/overtime-requests`                 | Body: `user_id`, `community_id`, `duty_type`, `preferred_date`, `preferred_time`, `end_time`, `estimated_hours`, `reason`, `attachments[]`                                                    |
| 18    | [18-update-overtime-request.png](../assets/rosters-duty-shifts/18-update-overtime-request.png)           | POST   | `/v1/overtime-requests/{id}`            | Body: `_method=PUT`, `community_id`, `duty_type`, `preferred_date`, `preferred_time`, `end_time`, `estimated_hours`, `reason`, `attachments[]`                                                |
| 19    | [19-get-overtime-pending-count.png](../assets/rosters-duty-shifts/19-get-overtime-pending-count.png)     | GET    | `/v1/overtime-requests/pending-count`   | -                                                                                                                                                                                             |
| 20    | [20-review-overtime-request.png](../assets/rosters-duty-shifts/20-review-overtime-request.png)           | POST   | `/v1/overtime-requests/{id}/review`     | Body: `_method=PUT`, `status` (approved, rejected), `review_note`                                                                                                                             |
| 21    | [21-delete-overtime-request.png](../assets/rosters-duty-shifts/21-delete-overtime-request.png)           | DELETE | `/v1/overtime-requests/{id}`            | -                                                                                                                                                                                             |
| 22    | [22-get-overtime-request-list.png](../assets/rosters-duty-shifts/22-get-overtime-request-list.png)       | GET    | `/v1/overtime-requests`                 | Params: `per_page`, `status` (approved, rejected, pending), `user_id`                                                                                                                         |
| 23    | [23-get-overtime-request-details.png](../assets/rosters-duty-shifts/23-get-overtime-request-details.png) | GET    | `/v1/overtime-requests/{id}`            | -                                                                                                                                                                                             |
