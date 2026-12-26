const PICKUP_POINTS = [
    'ул. Ленина, 10',
    'пр. Мира, 25',
    'ул. Гагарина, 7',
  ];
  
  export default function DeliveryOptions({ delivery, onChange }) {
    return (
      <div className="delivery">
        <h3>Доставка</h3>
        <label>
          <input
            type="radio"
            checked={delivery.method === 'pickup'}
            onChange={() => onChange({ method: 'pickup' })}
          />
          Самовывоз
        </label>
        <label>
          <input
            type="radio"
            checked={delivery.method === 'courier'}
            onChange={() => onChange({ method: 'courier' })}
          />
          Курьер
        </label>
  
        {delivery.method === 'courier' && (
          <div>
            <label>
              Адрес:
              <input
                value={delivery.address}
                onChange={e => onChange({ address: e.target.value })}
              />
            </label>
            <label>
              <input
                type="checkbox"
                checked={delivery.giftWrap}
                onChange={e => onChange({ giftWrap: e.target.checked })}
              />
              Подарочная упаковка (+100 руб.)
            </label>
          </div>
        )}
  
        {delivery.method === 'pickup' && (
          <label>
            Пункт выдачи:
            <select
              value={delivery.point}
              onChange={e => onChange({ point: e.target.value })}
            >
              <option value="">— выберите —</option>
              {PICKUP_POINTS.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </label>
        )}
      </div>
    );
  }