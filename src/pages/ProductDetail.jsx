import { useParams, Link } from 'react-router-dom';
import { HiOutlineArrowLeft, HiOutlineTruck, HiOutlineOfficeBuilding, HiOutlineLocationMarker } from 'react-icons/hi';
import { products, orders, vendors, trackingEvents } from '../data/mockData';
import TrackingTimeline from '../components/TrackingTimeline';

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);
  const order = orders.find((o) => o.productId === id);
  const vendor = order ? vendors.find((v) => v.id === order.vendorId) : null;
  const events = trackingEvents[id] || [];

  if (!product) {
    return (
      <div className="page">
        <div className="empty-state">
          <h2>Product Not Found</h2>
          <p>No product exists with ID: {id}</p>
          <Link to="/" className="btn btn-primary">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  const latestEvent = events[events.length - 1];
  const deliveryProgress = order
    ? Math.min(100, Math.round((events.length / 6) * 100))
    : 0;

  return (
    <div className="page product-detail">
      <Link to="/" className="back-link">
        <HiOutlineArrowLeft /> Back to Dashboard
      </Link>

      <div className="product-hero">
        <div className="product-image-card">
          <img src={product.image} alt={product.name} className="product-image" />
        </div>
        <div className="product-info-card">
          <div className="product-id-badge">{product.id}</div>
          <h1 className="product-title">{product.name}</h1>
          <span className="product-category">{product.category}</span>
          <span className={`status-badge large ${product.status.toLowerCase().replace(/\s/g, '-')}`}>
            {product.status}
          </span>
          <div className="specs-grid">
            {Object.entries(product.specs).map(([key, val]) => (
              <div className="spec-item" key={key}>
                <span className="spec-label">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                <span className="spec-value">{val}</span>
              </div>
            ))}
          </div>
          <div className="product-price">
            <span className="price-label">Unit Price</span>
            <span className="price-value">₹{product.price.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {order && (
        <>
          <div className="detail-section">
            <h2 className="section-title">
              <HiOutlineTruck /> Delivery & Order Details
            </h2>
            <div className="delivery-grid">
              <div className="card delivery-card">
                <h3>Estimated Delivery</h3>
                <div className="delivery-date">{order.estimatedDelivery}</div>
                <div className="delivery-progress">
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${deliveryProgress}%` }} />
                  </div>
                  <span className="progress-text">{deliveryProgress}% complete</span>
                </div>
                <div className="delivery-meta">
                  <div className="meta-row">
                    <span>Order Date</span>
                    <span>{order.orderDate}</span>
                  </div>
                  <div className="meta-row">
                    <span>Tracking #</span>
                    <span className="tracking-number">{order.trackingNumber}</span>
                  </div>
                  <div className="meta-row">
                    <span>PO Number</span>
                    <span>{order.poNumber}</span>
                  </div>
                  <div className="meta-row">
                    <span>Payment Terms</span>
                    <span>{order.paymentTerms}</span>
                  </div>
                </div>
              </div>

              <div className="card order-card">
                <h3>Bulk Order Summary</h3>
                <div className="order-summary">
                  <div className="summary-item">
                    <span className="summary-label">Quantity</span>
                    <span className="summary-value highlight">{order.quantity} units</span>
                  </div>
                  <div className="summary-item">
                    <span className="summary-label">Unit Price</span>
                    <span className="summary-value">₹{order.unitPrice.toLocaleString()}</span>
                  </div>
                  <div className="summary-item total">
                    <span className="summary-label">Total Amount</span>
                    <span className="summary-value">₹{order.totalAmount.toLocaleString()}</span>
                  </div>
                </div>
                <div className="address-section">
                  <div className="address-block">
                    <span className="address-label">📦 Shipping Address</span>
                    <p>{order.shippingAddress}</p>
                  </div>
                  <div className="address-block">
                    <span className="address-label">🧾 Billing Address</span>
                    <p>{order.billingAddress}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {vendor && (
            <div className="detail-section">
              <h2 className="section-title">
                <HiOutlineOfficeBuilding /> Vendor Details (B2B)
              </h2>
              <div className="card vendor-detail-card">
                <div className="vendor-header">
                  <div className="vendor-avatar large">{vendor.company.charAt(0)}</div>
                  <div>
                    <h3 className="vendor-company">{vendor.company}</h3>
                    <span className="vendor-gst">GST: {vendor.gst}</span>
                  </div>
                  <div className="vendor-rating-large">
                    <span className="rating-star">★</span> {vendor.rating}
                  </div>
                </div>
                <div className="vendor-details-grid">
                  <div className="vd-item">
                    <span className="vd-label">Contact Person</span>
                    <span className="vd-value">{vendor.contactPerson}</span>
                  </div>
                  <div className="vd-item">
                    <span className="vd-label">Email</span>
                    <span className="vd-value">{vendor.email}</span>
                  </div>
                  <div className="vd-item">
                    <span className="vd-label">Phone</span>
                    <span className="vd-value">{vendor.phone}</span>
                  </div>
                  <div className="vd-item full-width">
                    <span className="vd-label">Address</span>
                    <span className="vd-value">{vendor.address}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      <div className="detail-section">
        <h2 className="section-title">
          <HiOutlineLocationMarker /> Tracking Timeline
        </h2>
        {events.length > 0 ? (
          <div className="card">
            {latestEvent && (
              <div className="current-location">
                <span>Current Location:</span>
                <strong>{latestEvent.location}</strong>
                {latestEvent.warehouse !== '—' && <span className="current-wh">({latestEvent.warehouse})</span>}
              </div>
            )}
            <TrackingTimeline events={events} />
          </div>
        ) : (
          <div className="card">
            <p className="no-data">No tracking information available yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
