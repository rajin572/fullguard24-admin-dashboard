# Gemini Secure Community Dashboard

Gemini Secure Community management portal for managing residents, lots, visitors, maintenance, security, and estate operations.

## Get Guard List (it will use to assign guards select option to select guards. also Guards & Security Officers tab er get er jonno): 3rd image dekhe url api method body params sob add koro

### res: {

    "success": true,
    "status_code": 200,
    "message": "Guards retrieved successfully.",
    "data": {
        "current_page": 1,
        "data": [
            {
                "id": 1,
                "user_id": 6,
                "created_by": null,
                "operational_role": null,
                "psra_number": null,
                "psra_expires_at": null,
                "police_clearance": null,
                "assigned_device_model": null,
                "assigned_device_id": null,
                "assigned_device_imei": null,
                "device_assigned_at": null,
                "emergency_contact": null,
                "face_verification_image": null,
                "endorsements": null,
                "guard_emp_id": null,
                "base_salary": null,
                "name": "Guard 1",
                "created_at": "2026-12-06T12:49:47.000000Z",
                "updated_at": "2026-12-06T12:49:47.000000Z",
                "user": {
                    "id": 6,
                    "role_id": 4,
                    "first_name": "Security",
                    "last_name": "Guard",
                    "email": "guard@gmail.com",
                    "phone": null,
                    "avatar": "http://34.51.74.47/default_avatar.png",
                    "role": {
                        "id": 4,
                        "name": "Guard"
                    }
                },
                "shift_assignments": []
            }
        ],
        "first_page_url": "http://34.51.74.47/api/v1/guard?page=1",
        "from": 1,
        "last_page": 1,
        "last_page_url": "http://34.51.74.47/api/v1/guard?page=1",
        "links": [
            {
                "url": null,
                "label": "&laquo; Previous",
                "page": null,
                "active": false
            },
            {
                "url": "http://34.51.74.47/api/v1/guard?page=1",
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
        "path": "http://34.51.74.47/api/v1/guard",
        "per_page": 10,
        "prev_page_url": null,
        "to": 1,
        "total": 1
    }

}
