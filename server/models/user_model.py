from database import get_connection

def create_user(google_id, name, email, picture):
    conn = get_connection()
    cursor = conn.cursor()

    query = """
    INSERT INTO users (google_id, name, email, profile_picture)
    VALUES (%s, %s, %s, %s)
    ON DUPLICATE KEY UPDATE
        name = VALUES(name),
        email = VALUES(email),
        profile_picture = VALUES(profile_picture)
    """

    cursor.execute(query, (google_id, name, email, picture))
    conn.commit()
    cursor.close()
    conn.close()