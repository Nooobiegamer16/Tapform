// TapForm shared cart — persists across pages using localStorage.
// Each item: { id, name, variant, price, qty, icon }
const TapCart = {
  KEY: 'tapform_cart',

  getItems(){
    try { return JSON.parse(localStorage.getItem(this.KEY)) || []; }
    catch(e){ return []; }
  },

  saveItems(items){
    localStorage.setItem(this.KEY, JSON.stringify(items));
    this.updateBadge();
  },

  addItem(item){
    const items = this.getItems();
    items.push(Object.assign({ id: Date.now() + Math.random() }, item));
    this.saveItems(items);
  },

  removeItem(id){
    const items = this.getItems().filter(i => i.id !== id);
    this.saveItems(items);
  },

  updateQty(id, qty){
    const items = this.getItems();
    const found = items.find(i => i.id === id);
    if (found) found.qty = Math.max(1, qty);
    this.saveItems(items);
  },

  clear(){ this.saveItems([]); },

  subtotal(){
    return this.getItems().reduce((sum, i) => sum + (i.price * i.qty), 0);
  },

  count(){
    return this.getItems().reduce((sum, i) => sum + i.qty, 0);
  },

  updateBadge(){
    const el = document.getElementById('cart-count');
    if (el) el.textContent = this.count();
  }
};

document.addEventListener('DOMContentLoaded', () => TapCart.updateBadge());

function tapToast(message){
  let toast = document.getElementById('tap-toast');
  if (!toast){
    toast = document.createElement('div');
    toast.id = 'tap-toast';
    toast.style.cssText = 'position:fixed; bottom:24px; left:50%; transform:translateX(-50%) translateY(20px); background:#14161A; color:#EDEEEA; padding:14px 22px; font-family:Inter,sans-serif; font-size:14px; font-weight:500; border-radius:6px; opacity:0; transition:opacity .2s, transform .2s; z-index:999;';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  clearTimeout(toast._hideTimer);
  toast._hideTimer = setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
  }, 2200);
}

