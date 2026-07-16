import mysql.connector
import os
from urllib.parse import urlparse
from dotenv import load_dotenv

load_dotenv()

# Parse DATABASE_URL
db_url = os.environ.get('DATABASE_URL')
parsed = urlparse(db_url)

host = parsed.hostname
user = parsed.username
password = parsed.password
database = parsed.path.lstrip('/')

# Connect
conn = mysql.connector.connect(
    host=host,
    user=user,
    password=password,
    database=database,
    ssl_disabled=False,
    use_pure=True
)
cursor = conn.cursor()

# Read seed file
with open('/home/ubuntu/retail-analytics-dashboard/seed-data.sql', 'r') as f:
    sql_content = f.read()

# Split by semicolon and execute each statement
statements = [s.strip() for s in sql_content.split(';') if s.strip()]

count = 0
for stmt in statements:
    if 'INSERT INTO products' in stmt or 'INSERT INTO customers' in stmt or 'INSERT INTO orders' in stmt or 'INSERT INTO inventory' in stmt or 'INSERT INTO orderItems' in stmt:
        try:
            cursor.execute(stmt)
            count += 1
            if count % 100 == 0:
                print(f"Executed {count} statements...")
        except Exception as e:
            if 'Duplicate entry' not in str(e):
                print(f"Error: {e}")
                print(f"Statement: {stmt[:100]}")

conn.commit()
cursor.close()
conn.close()

print(f"✓ Seeded {count} records")
