# Sites & Fleet Scope

## get all community list API: 1st image dekhe url api method body params sob add koro

### res: {

    "success": true,
    "status_code": 200,
    "message": "Communities retrieved successfully.",
    "data": [
        {
            "id": 1,
            "name": "Phoenix Village Park 1",
            "phases": [
                "Phase 1",
                "Phase 3"
            ],
            "active_gatehouses": [
                "Gate 2: Main Resident & Visitor update",
                "Gate 1: Avenue Gate"
            ]
        }
    ]

}

Note: ei api ekhn o fully complete na eita note raikkho. eita ekhn ja ashe kro but pore onk kichu add hobe.

## Get community details API: 2nd image dekhe url api method body params sob add koro

### res: {

    "success": true,
    "status_code": 200,
    "message": "Community site details retrieved successfully.",
    "data": {
        "id": 1,
        "user_id": 2,
        "name": "Phoenix Village Park 1",
        "created_by": 1,
        "legal_entity_name": "Phoenix Park Village 1 Executive Ltd",
        "classification_type": "Gated Residential Estate update",
        "parish": "West Lonport",
        "city": "Spanish Town update",
        "street_address": "82153 Scot Lights",
        "official_email": "Camryn93@gmail.com",
        "office_phone": "437-940-6338",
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
        ],
        "gps_buffer_meters": 50,
        "active_standing_order_version": null,
        "phases": [
            "Phase 1",
            "Phase 3"
        ],
        "total_lots": 50,
        "registered_lots_count": 0,
        "active_gatehouses": [
            "Gate 2: Main Resident & Visitor update",
            "Gate 1: Avenue Gate"
        ],
        "subscription_tier": "Sentinel Tier",
        "contract_start": "2026-12-10T00:00:00.000000Z",
        "contract_end": "2027-12-10T00:00:00.000000Z",
        "minimum_guard_arming": "Armed Tactical (PSRA Firearm) update",
        "anti_sleep_time": "20",
        "created_at": "2026-12-06T12:49:47.000000Z",
        "updated_at": "2026-12-20T07:29:22.000000Z",
        "user": {
            "id": 2,
            "first_name": "Don",
            "last_name": "Casper",
            "email": "community@gmail.com",
            "phone": "773-831-1483"
        },
        "creator": {
            "id": 1,
            "first_name": "Super",
            "last_name": "Admin",
            "email": "admin@gmail.com",
            "phone": null
        }
    }

}

note: Community detail modal e guard api ekhn o pai nai. pailei dibo. Tarpor details e incident tab e click korle incident list api call hobe params e community_id diye, Standing offer er jonno api ami niche diye disi ar Download sop pdf ei button hobe na.

## Add new community API: 3rd and 4th image dekhe url api method body params sob add koro

Note: onk kichu notun add hobe filed e. Subscription hobe static apadoto. ar boundary_polygon[0][lat] boundary_polygon[0][lat] ei gula hobe ekta map er size er round radius hobe na ekta map jemn hy omn hobe jemn doro ami dhaka select korci dhakar sob gula side er polygon add hobe eidik e. mainy amar ekta map er boundary lagbe kono radius na.

## Update community API: 5th image dekhe url api method body params sob add koro

## Delete community API: 6th image dekhe url api method body params sob add koro

## Add new standing order API: 7th image dekhe url api method body params sob add koro

Note: version_label e sudu number diba kono v lagaiba na

## Update standing order API: 8th image dekhe url api method body params sob add koro

## Delete standing order API: 9th image dekhe url api method body params sob add koro

## get all standing order list API: 10th image dekhe url api method body params sob add koro

### Res: {

    "success": true,
    "status_code": 200,
    "message": "Standing orders retrieved successfully.",
    "data": {
        "current_page": 1,
        "data": [
            {
                "id": 1,
                "community_id": 1,
                "published_by": 1,
                "version_label": "1.2",
                "reviewer_name": "Ana Walter",
                "title": "Revised commercial vehicle verification procedure",
                "instructions": "this is the instructions",
                "created_at": "2026-12-24T11:34:25.000000Z",
                "updated_at": "2026-12-24T11:34:25.000000Z",
                "publisher": {
                    "id": 1,
                    "first_name": "Super",
                    "last_name": "Admin"
                }
            }
        ],
        "first_page_url": "http://34.51.74.47/api/v1/standing-orders?page=1",
        "from": 1,
        "last_page": 1,
        "last_page_url": "http://34.51.74.47/api/v1/standing-orders?page=1",
        "links": [
            {
                "url": null,
                "label": "&laquo; Previous",
                "page": null,
                "active": false
            },
            {
                "url": "http://34.51.74.47/api/v1/standing-orders?page=1",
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
        "path": "http://34.51.74.47/api/v1/standing-orders",
        "per_page": 10,
        "prev_page_url": null,
        "to": 1,
        "total": 1
    }

}

## get standing order details API: 11th image dekhe url api method body params sob add koro

### Res: {

    "success": true,
    "status_code": 200,
    "message": "Standing order details retrieved successfully.",
    "data": {
        "id": 1,
        "community_id": 1,
        "published_by": 1,
        "version_label": "1.2",
        "reviewer_name": "Ana Walter",
        "title": "Revised commercial vehicle verification procedure",
        "instructions": "this is the instructions",
        "created_at": "2026-12-24T11:34:25.000000Z",
        "updated_at": "2026-12-24T11:34:25.000000Z",
        "publisher": {
            "id": 1,
            "first_name": "Super",
            "last_name": "Admin"
        }
    }

}

##
