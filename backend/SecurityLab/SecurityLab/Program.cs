using System;
using System.Security.Cryptography;
using System.Text;

class Program
{
    static void Main()
    {
        string password = "cAESarcipher";
        string saltString = "MortonTable";
        int iterations = 150000;
        int keySize = 32;

        string nonceBase64 = "Hw3CmqIzIdtl2HxA";
        string ciphertextBase64 = "sDo3rh7SkKzPH2uUrLRmeeQM7nlbUJCTEqGFE12I0y5upUxxo7ygX4CaAACojgHZ7Vqq3SlmoKq3lEaWrwJCfzinvao5wgUyXm6g3i6MJLOScT7og64MHDCxAeVRMMa87U4lGecEMnU2XfV6k0hc3kcBMuYokxc1cyneJXY7rAqNKxp2ofkeii1qCSaK13I=";
        string tagBase64 = "jrlRxUBWiisnlAn2Nt3aKQ==";

        byte[] passwordBytes = Encoding.UTF8.GetBytes(password);
        byte[] saltBytes = Encoding.UTF8.GetBytes(saltString);

        byte[] key = Rfc2898DeriveBytes.Pbkdf2(
            passwordBytes,
            saltBytes,
            iterations,
            HashAlgorithmName.SHA256,
            keySize
        );

        byte[] nonce = Convert.FromBase64String(nonceBase64);
        byte[] ciphertext = Convert.FromBase64String(ciphertextBase64);
        byte[] tag = Convert.FromBase64String(tagBase64);

        byte[] plaintext = new byte[ciphertext.Length];

        using var aes = new AesGcm(key, tag.Length);
        aes.Decrypt(nonce, ciphertext, tag, plaintext);

        string result = Encoding.UTF8.GetString(plaintext);

        Console.WriteLine("Decrypted plaintext:");
        Console.WriteLine(result);
    }
}