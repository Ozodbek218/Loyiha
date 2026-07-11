import { useNavigate } from 'react-router-dom';
import { useI18n } from '../context/I18nContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { formatUZS } from '../components/Icon.jsx';
import './MyOrdersPage.css';

export function MyOrdersPage() {
  const { t, lang } = useI18n();
  const { products, orders } = useStore();
  const navigate = useNavigate();

  const userOrders = orders;

  const allItems = userOrders.flatMap(order =>
    order.items.map(item => {
      const product = products.find(p => p.id === item.productId);
      return { ...item, product, orderId: order.id, orderDate: order.date, orderStatus: order.status };
    }).filter(x => x.product)
  );

  if (allItems.length === 0) {
    return (
      <div className="my-orders-page">
        <div className="my-orders-container">
          <h1 className="my-orders-title">{t.my_orders.title}</h1>
          <div className="my-orders-empty">{t.my_orders.empty}</div>
          <button onClick={() => navigate('/products')} className="my-orders-shop-btn">
            {t.my_orders.continue}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="my-orders-page">
      <div className="my-orders-container">
        <h1 className="my-orders-title">{t.my_orders.title}</h1>

        <div className="my-orders-stats">
          <div className="my-orders-stat">
            <div className="my-orders-stat-num">{userOrders.length}</div>
            <div className="my-orders-stat-label">{t.my_orders.total_orders}</div>
          </div>
          <div className="my-orders-stat">
            <div className="my-orders-stat-num">{allItems.length}</div>
            <div className="my-orders-stat-label">{t.my_orders.total_items}</div>
          </div>
          <div className="my-orders-stat">
            <div className="my-orders-stat-num">{formatUZS(userOrders.reduce((s, o) => s + o.total, 0))}</div>
            <div className="my-orders-stat-label">{t.my_orders.total_spent}</div>
          </div>
        </div>

        <div className="my-orders-list">
          {userOrders.map(order => (
            <div key={order.id} className="my-orders-card">
              <div className="my-orders-card-header">
                <div className="my-orders-card-id">{order.id}</div>
                <div className="my-orders-card-date">{order.date}</div>
                <div className={`my-orders-card-status my-orders-card-status--${order.status}`}>{order.status}</div>
              </div>
              <div className="my-orders-card-items">
                {order.items.map(item => {
                  const product = products.find(p => p.id === item.productId);
                  if (!product) return null;
                  return (
                    <div key={item.productId} className="my-orders-card-item">
                      <img src={product.image} className="my-orders-card-img" alt="" />
                      <div className="my-orders-card-info">
                        <div className="my-orders-card-name">{product.name[lang]}</div>
                        <div className="my-orders-card-price">{formatUZS(product.price)}</div>
                      </div>
                      <div className="my-orders-card-qty">×{item.qty}</div>
                      <div className="my-orders-card-subtotal">{formatUZS(product.price * item.qty)}</div>
                    </div>
                  );
                })}
              </div>
              <div className="my-orders-card-footer">
                <div className="my-orders-card-total">
                  {t.my_orders.order_total}: <strong>{formatUZS(order.total)}</strong>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
