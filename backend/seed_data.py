from api.models import Country, Service, ServicePrice, State

c = Country.objects.first()
print('country', c.id if c else None, c.name if c else None)

s, created = Service.objects.get_or_create(
    title='Document Legalization',
    defaults={
        'description': 'Standard document legalization service',
        'features': ['Embassy legalization', 'Ministry authentication'],
        'is_active': True,
        'order': 1,
    }
)
print('service', s.id, 'created' if created else 'existed')

if c is not None:
    sp, sp_created = ServicePrice.objects.get_or_create(
        service=s,
        country=c,
        defaults={'price': '150.00', 'currency': 'USD', 'is_active': True}
    )
    print('price', sp.price, sp.currency, 'created' if sp_created else 'existed')

    st, st_created = State.objects.get_or_create(
        country=c,
        name="N'Djamena"
    )
    print('state', st.id, st.name, 'created' if st_created else 'existed')

print('services:', list(Service.objects.values('id', 'title')))
print('states:', list(State.objects.filter(country=c).values('id', 'name')))
