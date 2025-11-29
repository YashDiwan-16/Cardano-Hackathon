# Expo Go Connection Troubleshooting

## Error: "Failed to download remote update"

This error means Expo Go can't connect to the Metro bundler server.

### Quick Fixes:

1. **Restart Metro Bundler:**
   ```bash
   # Stop any running Expo servers, then:
   npx expo start --clear
   ```

2. **Check Network Connection:**
   - Make sure your phone and computer are on the **same Wi-Fi network**
   - Try disabling VPN if active
   - Check firewall settings (Windows Defender, antivirus)

3. **Use Tunnel Mode (if same network doesn't work):**
   ```bash
   npx expo start --tunnel
   ```
   This uses Expo's tunnel service to bypass network issues.

4. **Use LAN Mode (faster, same network required):**
   ```bash
   npx expo start --lan
   ```

5. **Manually Enter Connection URL:**
   - When Metro starts, it shows a QR code and connection URL
   - In Expo Go app, tap "Enter URL manually"
   - Enter the URL shown in terminal (usually like `exp://192.168.x.x:8081`)

6. **Reset Expo Go App:**
   - Close Expo Go completely
   - Clear Expo Go cache (Settings > Apps > Expo Go > Clear Cache)
   - Restart Expo Go

7. **Check Windows Firewall:**
   - Windows may be blocking port 8081
   - Allow Node.js through firewall
   - Or temporarily disable firewall to test

### Steps to Connect:

1. Start the server:
   ```bash
   npx expo start --clear
   ```

2. Scan QR code with Expo Go app OR
   
3. Open Expo Go app and tap "Enter URL manually"
   
4. Enter the URL shown in terminal

### If Still Not Working:

- Try tunnel mode: `npx expo start --tunnel`
- Check antivirus/firewall isn't blocking Node.js
- Restart router/Wi-Fi
- Use USB debugging with `adb` (Android) or WiFi debugging

