import json
import urllib.request

ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzgwNDE1MzE0LCJpYXQiOjE3ODA0MTUwMTQsImp0aSI6IjE2ZjhmYTFkNTgwNDRjOWY5YWMxZDE2MTRlNDc1NTgyIiwidXNlcl9pZCI6M30.iSQIIHQMydi_nZTRFi2iudXsMGbIo9afzn8WaRXPeoY"

headers = {
    'Content-Type': 'application/json',
    'Authorization': f'Bearer {ACCESS_TOKEN}'
}

# Create application
url = 'http://127.0.0.1:8000/api/applications'
data = json.dumps({
    'application_type': 'test',
    'data': {'name': 'Test Applicant'}
}).encode()
req = urllib.request.Request(url, data=data, headers=headers)
try:
    res = urllib.request.urlopen(req)
    body = res.read().decode()
    print('CREATE_RESPONSE')
    print(body)
    resp = json.loads(body)
    app_id = resp.get('id')
    if app_id:
        # Confirm payment
        confirm_url = f'http://127.0.0.1:8000/api/applications/{app_id}/confirm_payment'
        req2 = urllib.request.Request(confirm_url, data=b'', headers={})
        res2 = urllib.request.urlopen(req2)
        print('CONFIRM_RESPONSE')
        print(res2.read().decode())

        # Get application
        get_url = f'http://127.0.0.1:8000/api/applications/{app_id}'
        req3 = urllib.request.Request(get_url, headers=headers)
        res3 = urllib.request.urlopen(req3)
        print('GET_RESPONSE')
        print(res3.read().decode())

except Exception as e:
    print('ERROR', e)
