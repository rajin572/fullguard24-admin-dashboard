# Live Operations & Dispatch

## Get Incident API: 1st image dekhe url api method body params sob add koro

### res:{

    "success": true,
    "status_code": 200,
    "message": "Community incident reports retrieved successfully.",
    "data": {
        "counts": {
            "all": 0,
            "pending": 0,
            "in_progress": 0,
            "completed": 0
        },
        "reports": {
            "current_page": 1,
            "data": [
                {
                    "id": 12,
                    "community_id": 1,
                    "resident_id": 19,
                    "guard_id": null,
                    "user_id": 36,
                    "classification": "Suspicious Person",
                    "category": "low",
                    "details": "rrr",
                    "location_details": "259R+42X, 259R+42X, Molynes Rd, Kingston, Jamaica, Eastwood Park, Kingston, St. Andrew Parish",
                    "attachments": null,
                    "status": "pending",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-21T21:07:19.000000Z",
                    "updated_at": "2026-12-21T21:07:19.000000Z",
                    "resident": {
                        "id": 19,
                        "user_id": 36,
                        "community_id": 1,
                        "lot_number": "23"
                    },
                    "user": {
                        "id": 36,
                        "first_name": "evan",
                        "last_name": "007",
                        "phone": "01621756919"
                    }
                },
                {
                    "id": 11,
                    "community_id": 1,
                    "resident_id": 1,
                    "guard_id": null,
                    "user_id": 5,
                    "classification": "Street Lighting",
                    "category": "medium",
                    "details": "Et est rerum dolor et consequatur rerum. In qui voluptatum molestiae sed deserunt molestias. Consectetur nesciunt rerum nam. Ullam cum corrupti quibusdam adipisci saepe ratione id.",
                    "location_details": "594 Francesca Pine",
                    "attachments": null,
                    "status": "pending",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-20T05:51:22.000000Z",
                    "updated_at": "2026-12-20T05:51:22.000000Z",
                    "resident": {
                        "id": 1,
                        "user_id": 5,
                        "community_id": 1,
                        "lot_number": "695"
                    },
                    "user": {
                        "id": 5,
                        "first_name": "John",
                        "last_name": "(Resident)",
                        "phone": null
                    }
                },
                {
                    "id": 10,
                    "community_id": 1,
                    "resident_id": 24,
                    "guard_id": null,
                    "user_id": 48,
                    "classification": "Suspicious Vehicle",
                    "category": "high",
                    "details": "ddfdfdf",
                    "location_details": "Lot 989, Cheryl Mcgowan, Phase 1",
                    "attachments": [
                        "http://34.51.74.47/uploads/incident/6b1d5148731b2_6a1d204415.webp"
                    ],
                    "status": "completed",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-12T13:51:04.000000Z",
                    "updated_at": "2026-12-12T13:51:12.000000Z",
                    "resident": {
                        "id": 24,
                        "user_id": 48,
                        "community_id": 1,
                        "lot_number": "989"
                    },
                    "user": {
                        "id": 48,
                        "first_name": "Din Islam 2",
                        "last_name": "Razin",
                        "phone": "01647742758"
                    }
                },
                {
                    "id": 9,
                    "community_id": 1,
                    "resident_id": 21,
                    "guard_id": null,
                    "user_id": 43,
                    "classification": "Suspicious Person",
                    "category": "low",
                    "details": "I feel bad",
                    "location_details": "Union Square/Market Street, 1-99 Stockton St, Union Square, San Francisco, CA",
                    "attachments": [
                        "http://34.51.74.47/uploads/incident/6b1c372133a42_9c2c4f1bae.webp"
                    ],
                    "status": "pending",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-11T17:47:13.000000Z",
                    "updated_at": "2026-12-11T17:47:13.000000Z",
                    "resident": {
                        "id": 21,
                        "user_id": 43,
                        "community_id": 1,
                        "lot_number": "123"
                    },
                    "user": {
                        "id": 43,
                        "first_name": "Omar 2",
                        "last_name": "Ebanks",
                        "phone": "0184844994"
                    }
                },
                {
                    "id": 8,
                    "community_id": 1,
                    "resident_id": 19,
                    "guard_id": null,
                    "user_id": 36,
                    "classification": "Property Damage",
                    "category": "low",
                    "details": "eee",
                    "location_details": "259R+42X, 259R+42X, Molynes Rd, Kingston, Jamaica, Eastwood Park, Kingston, St. Andrew Parish",
                    "attachments": [
                        "http://34.51.74.47/uploads/incident/6b1aeb457bd6b_98c7423e4b.webp"
                    ],
                    "status": "pending",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-10T18:11:17.000000Z",
                    "updated_at": "2026-12-10T18:11:17.000000Z",
                    "resident": {
                        "id": 19,
                        "user_id": 36,
                        "community_id": 1,
                        "lot_number": "23"
                    },
                    "user": {
                        "id": 36,
                        "first_name": "evan",
                        "last_name": "007",
                        "phone": "01621756919"
                    }
                },
                {
                    "id": 7,
                    "community_id": 1,
                    "resident_id": 17,
                    "guard_id": null,
                    "user_id": 33,
                    "classification": "Suspicious Person",
                    "category": "low",
                    "details": "hello I am done",
                    "location_details": "Union Square/Market Street, 1-99 Stockton St, Union Square, San Francisco, CA",
                    "attachments": [
                        "http://34.51.74.47/uploads/incident/6b1acde165d48_8fa77acd67.webp",
                        "http://34.51.74.47/uploads/incident/6b1acde1a74f8_3dbf0f127d.webp"
                    ],
                    "status": "completed",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-10T16:05:53.000000Z",
                    "updated_at": "2026-12-10T16:59:48.000000Z",
                    "resident": {
                        "id": 17,
                        "user_id": 33,
                        "community_id": 1,
                        "lot_number": "223"
                    },
                    "user": {
                        "id": 33,
                        "first_name": "Al",
                        "last_name": "Imran",
                        "phone": "01976672506"
                    }
                },
                {
                    "id": 6,
                    "community_id": 1,
                    "resident_id": 11,
                    "guard_id": null,
                    "user_id": 25,
                    "classification": "Suspicious Person",
                    "category": "medium",
                    "details": "gg",
                    "location_details": "259R+42X, 259R+42X, Molynes Rd, Kingston, Jamaica, Eastwood Park, Kingston, St. Andrew Parish",
                    "attachments": [
                        "http://34.51.74.47/uploads/incident/6b19996f83ac0_6ff8e30742.webp"
                    ],
                    "status": "completed",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-09T18:09:51.000000Z",
                    "updated_at": "2026-12-10T17:03:35.000000Z",
                    "resident": {
                        "id": 11,
                        "user_id": 25,
                        "community_id": 1,
                        "lot_number": "199"
                    },
                    "user": {
                        "id": 25,
                        "first_name": "Sazzat 1",
                        "last_name": "Hossen 1",
                        "phone": "0175580000"
                    }
                },
                {
                    "id": 5,
                    "community_id": 1,
                    "resident_id": 11,
                    "guard_id": 1,
                    "user_id": 25,
                    "classification": "Suspicious Vehicle",
                    "category": "medium",
                    "details": "hello",
                    "location_details": "259R+42X, 259R+42X, Molynes Rd, Kingston, Jamaica, Eastwood Park, Kingston, St. Andrew Parish",
                    "attachments": [
                        "http://34.51.74.47/uploads/incident/6b1996420058c_c007e3cbf8.webp"
                    ],
                    "status": "completed",
                    "assigned_unit": "Unit 10",
                    "assigned_officer": "Boyd Hamill",
                    "assigned_officer_number": null,
                    "created_at": "2026-12-09T17:56:18.000000Z",
                    "updated_at": "2026-12-09T18:08:07.000000Z",
                    "resident": {
                        "id": 11,
                        "user_id": 25,
                        "community_id": 1,
                        "lot_number": "199"
                    },
                    "user": {
                        "id": 25,
                        "first_name": "Sazzat 1",
                        "last_name": "Hossen 1",
                        "phone": "0175580000"
                    }
                },
                {
                    "id": 4,
                    "community_id": 1,
                    "resident_id": 9,
                    "guard_id": null,
                    "user_id": 17,
                    "classification": "Suspicious Vehicle",
                    "category": "low",
                    "details": "Hello I am not happy",
                    "location_details": "banani",
                    "attachments": [
                        "http://34.51.74.47/uploads/incident/6b18375c6e31a_84bb7b6ae2.webp"
                    ],
                    "status": "pending",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-08T16:59:08.000000Z",
                    "updated_at": "2026-12-08T16:59:08.000000Z",
                    "resident": {
                        "id": 9,
                        "user_id": 17,
                        "community_id": 1,
                        "lot_number": "12345"
                    },
                    "user": {
                        "id": 17,
                        "first_name": "Imran",
                        "last_name": "Khan",
                        "phone": "01976633993"
                    }
                },
                {
                    "id": 3,
                    "community_id": 1,
                    "resident_id": 7,
                    "guard_id": null,
                    "user_id": 12,
                    "classification": "Trespassing",
                    "category": "low",
                    "details": "gggg",
                    "location_details": "fff",
                    "attachments": [
                        "http://34.51.74.47/uploads/incident/6b15a55e18db1_1b1732af25.webp"
                    ],
                    "status": "pending",
                    "assigned_unit": null,
                    "assigned_officer": null,
                    "assigned_officer_number": null,
                    "created_at": "2026-12-06T18:11:42.000000Z",
                    "updated_at": "2026-12-06T18:11:42.000000Z",
                    "resident": {
                        "id": 7,
                        "user_id": 12,
                        "community_id": 1,
                        "lot_number": "143"
                    },
                    "user": {
                        "id": 12,
                        "first_name": "Sanjida",
                        "last_name": "Rita",
                        "phone": "730-488-7597"
                    }
                }
            ],
            "first_page_url": "http://34.51.74.47/api/v1/admin/incident?page=1",
            "from": 1,
            "last_page": 2,
            "last_page_url": "http://34.51.74.47/api/v1/admin/incident?page=2",
            "links": [
                {
                    "url": null,
                    "label": "&laquo; Previous",
                    "page": null,
                    "active": false
                },
                {
                    "url": "http://34.51.74.47/api/v1/admin/incident?page=1",
                    "label": "1",
                    "page": 1,
                    "active": true
                },
                {
                    "url": "http://34.51.74.47/api/v1/admin/incident?page=2",
                    "label": "2",
                    "page": 2,
                    "active": false
                },
                {
                    "url": "http://34.51.74.47/api/v1/admin/incident?page=2",
                    "label": "Next &raquo;",
                    "page": 2,
                    "active": false
                }
            ],
            "next_page_url": "http://34.51.74.47/api/v1/admin/incident?page=2",
            "path": "http://34.51.74.47/api/v1/admin/incident",
            "per_page": 10,
            "prev_page_url": null,
            "to": 10,
            "total": 12
        }
    }

}

## Get Incident API Details: 2nd image dekhe url api method body params sob add koro

### res:{

    "success": true,
    "status_code": 200,
    "message": "Incident report details retrieved successfully.",
    "data": {
        "id": 12,
        "community_id": 1,
        "resident_id": 19,
        "guard_id": null,
        "user_id": 36,
        "classification": "Suspicious Person",
        "category": "low",
        "details": "rrr",
        "location_details": "259R+42X, 259R+42X, Molynes Rd, Kingston, Jamaica, Eastwood Park, Kingston, St. Andrew Parish",
        "attachments": null,
        "status": "pending",
        "assigned_unit": null,
        "assigned_officer": null,
        "assigned_officer_number": null,
        "created_at": "2026-12-21T21:07:19.000000Z",
        "updated_at": "2026-12-21T21:07:19.000000Z",
        "community": {
            "id": 1,
            "name": "Phoenix Village Park 1"
        },
        "resident": {
            "id": 19,
            "user_id": 36,
            "community_id": 1,
            "lot_number": "23"
        },
        "user": {
            "id": 36,
            "first_name": "evan",
            "last_name": "007",
            "phone": "01621756919",
            "email": "evanahamed16@gmail.com"
        },
        "logs": [
            {
                "id": 19,
                "incident_id": 12,
                "actor_id": 36,
                "title": "Ticket Created",
                "subtitle": "Reported by resident",
                "occurred_at": "2026-12-21T21:07:19.000000Z",
                "created_at": "2026-12-21T21:07:19.000000Z",
                "updated_at": "2026-12-21T21:07:19.000000Z",
                "actor": {
                    "id": 36,
                    "first_name": "evan",
                    "last_name": "007"
                }
            }
        ]
    }

}

## Assign Guard API: 3rd image dekhe url api method body params sob add koro

## Get Guard List (it will use to assign guards select option to select guards. also Guards & Security Officers tab er get er jonno): 4th image dekhe url api method body params sob add koro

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

## Completed incident: 5th image dekhe url api method body params sob add koro

## Get all sos list: 6th image dekhe url api method body params sob add koro

### Res:

##

##

##

##

##
