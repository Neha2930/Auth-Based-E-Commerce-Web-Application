from flask import Flask, render_template, request, redirect, url_for, session, flash, jsonify
import os

app = Flask(__name__)
app.secret_key = 'super_secret_key_for_dev_only'

# In-memory users for simulation (no real DB)
users = {}

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']
        if email in users and users[email]['password'] == password:
            session['user'] = email
            flash('Login successful!')
            return redirect(url_for('dashboard'))
        else:
            flash('Invalid credentials!')
    return render_template('login.html')

@app.route('/register', methods=['GET', 'POST'])
def register():
    if request.method == 'POST':
        email = request.form['email']
        password = request.form['password']
        confirm_password = request.form['confirm_password']
        if password != confirm_password:
            flash('Passwords do not match!')
            return render_template('register.html')
        if email in users:
            flash('User already exists!')
            return render_template('register.html')
        if not email or not password:
            flash("All required fields must be filled!")
            return render_template('register.html')
        
        # Collect other fields
        user_data = {
            'full_name': request.form.get('full_name', ''),
            'phone': request.form.get('phone', ''),
            'address': request.form.get('address', ''),
            'city': request.form.get('city', ''),
            'state': request.form.get('state', ''),
            'zip_code': request.form.get('zip_code', ''),
            'dob': request.form.get('dob', ''),
            'gender': request.form.get('gender', ''),
            'hobbies': request.form.getlist('hobbies'),
            'password': password
        }
        users[email] = user_data
        session['user'] = email
        flash('Registration successful! Welcome to shopping dashboard.')
        return redirect(url_for('dashboard'))
    return render_template('register.html')

@app.route('/dashboard')
def dashboard():
    if 'user' not in session:
        flash('Please login or register first!')
        return redirect(url_for('index'))
    return render_template('shopping.html', user=session['user'])

@app.route('/logout')
def logout():
    session.pop('user', None)
    session.pop('cart', None)
    flash('Logged out successfully!')
    return redirect(url_for('index'))

# E-Commerce APIs
@app.route('/api/products')
def get_products():
    products = [
        {'id': 1, 'name': 'iPhone 15 Pro Max', 'price': 119999, 'image': 'https://m.media-amazon.com/images/I/71cSV-RTBSL._AC_SL1500_.jpg', 'category': 'phone'},
        {'id': 2, 'name': 'MacBook Pro M3', 'price': 169990, 'image': 'https://m.media-amazon.com/images/I/81LWX-XM1JL._AC_SL1500_.jpg', 'category': 'laptop'},
        {'id': 3, 'name': 'Samsung Galaxy S24 Ultra', 'price': 129999, 'image': 'https://m.media-amazon.com/images/I/81XqB5n65tL._AC_SL1500_.jpg', 'category': 'phone'},
        {'id': 4, 'name': 'Dell XPS 13', 'price': 109990, 'image': 'https://m.media-amazon.com/images/I/61XB3lhdpQL._AC_SL1200_.jpg', 'category': 'laptop'},
        {'id': 5, 'name': 'AirPods Pro 2', 'price': 24900, 'image': 'https://m.media-amazon.com/images/I/71E4TBRD7NL._AC_SL1500_.jpg', 'category': 'accessory'},
        {'id': 6, 'name': 'iPad Pro 12.9"', 'price': 99990, 'image': 'https://m.media-amazon.com/images/I/71cSV-RTBSL._AC_SL1500_.jpg', 'category': 'tablet'}
    ]
    return jsonify(products)

@app.route('/api/cart/add', methods=['POST'])
def add_to_cart():
    data = request.json
    if 'cart' not in session:
        session['cart'] = {}
    product_id = data['id']
    qty = data.get('quantity', 1)
    if product_id in session['cart']:
        session['cart'][product_id] += qty
    else:
        session['cart'][product_id] = qty
    session.modified = True
    return jsonify({'success': True, 'cart': session['cart']})

@app.route('/api/cart')
def get_cart():
    cart = session.get('cart', {})
    total = sum(cart.get(pid, 0) * next((p['price'] for p in get_products_internal() if p['id'] == pid), 0) for pid in cart)
    return jsonify({'cart': cart, 'total': total})

def get_products_internal():
    return [
        {'id': 1, 'price': 119999},
        {'id': 2, 'price': 169990},
        {'id': 3, 'price': 129999},
        {'id': 4, 'price': 109990},
        {'id': 5, 'price': 24900},
        {'id': 6, 'price': 99990}
    ]

@app.route('/api/cart/clear', methods=['POST'])
def clear_cart():
    session['cart'] = {}
    session.modified = True
    return jsonify({'success': True})

if __name__ == '__main__':
    app.run(debug=True)

