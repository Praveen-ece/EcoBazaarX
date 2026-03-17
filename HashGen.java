import java.security.SecureRandom;

public class HashGen {
    // BCrypt implementation to generate hash for "admin123"
    public static void main(String[] args) throws Exception {
        // Use Spring's BCrypt jar that's already downloaded
        String cp = System.getProperty("user.home") + "/.m2/repository/org/springframework/security/spring-security-crypto/6.4.4/spring-security-crypto-6.4.4.jar";
        System.out.println("Classpath: " + cp);
    }
}
