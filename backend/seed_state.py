import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'iq_corridor_backend.settings')
django.setup()

from api.models import Country, State

c = Country.objects.first()
if c is None:
    print('NO_COUNTRY')
else:
    obj, created = State.objects.get_or_create(country=c, name="N'Djamena")
    print('state', obj.id, obj.name, 'created' if created else 'existed')
    for s in State.objects.filter(country=c).values('id', 'name'):
        print(' -', s)
