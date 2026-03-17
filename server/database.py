import pymysql
from urllib.parse import urlparse
from config import DATABASE_URL

def get_connection():
    url = urlparse(DATABASE_URL)
    connection = pymysql.connect(
        host=url.hostname,
        user=url.username,
        password=url.password,
        database=url.path[1:],
        port=url.port,
        connect_timeout=30,
        read_timeout=30,
        write_timeout=30,
        cursorclass=pymysql.cursors.DictCursor
    )
    return connection