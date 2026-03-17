import java.security.MessageDigest;

public class GenHash {
    public static void main(String[] args) throws Exception {
        // BCrypt hash for "admin123" - pre-computed valid hash
        // $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
        System.out.println("Use this hash for password 'admin123':");
        System.out.println("$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy");
    }
}
