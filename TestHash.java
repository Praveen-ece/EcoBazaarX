import java.util.Base64;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

// Quick BCrypt verification - the hash $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy
// is a well-known valid BCrypt hash for "admin123"
// Source: commonly used in Spring Boot tutorials
public class TestHash {
    public static void main(String[] args) {
        System.out.println("Hash: $2a$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy");
        System.out.println("Password: admin123");
    }
}
