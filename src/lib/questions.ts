import type { Question } from '@/lib/types';

export const questions: Question[] = [
    // Q1: Phishing
    {
        topic: "Phishing",
        scenario: "You receive an email from your bank asking you to click a link immediately to verify your account credentials or face closure. The email looks legitimate.",
        question: "What is the safest action to take?",
        options: [
            { text: "Click the link and enter your details.", isCorrect: false, explanation: "This is a classic **Phishing** attack. Never click links in suspicious emails asking for credentials." },
            { text: "Call the bank using a verified number from their official website.", isCorrect: true, explanation: "Always verify suspicious requests through official channels, not via links in the email." },
            { text: "Reply to the email asking for more information.", isCorrect: false, explanation: "Replying confirms your email address is active to the attacker." },
        ]
    },
    // Q2: Password Strength
    {
        topic: "Password Strength",
        scenario: "You're creating a new password for a sensitive work account. You are tempted to use 'Password123!'",
        question: "Which option creates a strong, secure password?",
        options: [
            { text: "'Password123!'", isCorrect: false, explanation: "Too common and easy to guess. Avoid dictionary words and simple number sequences." },
            { text: "A random 8-character sequence of letters and numbers.", isCorrect: false, explanation: "Better, but 8 characters is often too short. Aim for 12 or more." },
            { text: "A passphrase of 16+ characters, like 'TheBigBlueElephantJumpedOverTheMoon!'", isCorrect: true, explanation: "Long passphrases using mixed characters are strong and easier to remember than random strings." },
        ]
    },
    // Q3: Multi-Factor Authentication (MFA)
    {
        topic: "Multi-Factor Authentication (MFA)",
        scenario: "One of your online accounts is breached and the password is stolen. You use that same password for several other accounts.",
        question: "What is the most important extra layer of defense to prevent an attacker from immediately accessing your other accounts?",
        options: [
            { text: "Change the password monthly.", isCorrect: false, explanation: "While good practice, it doesn't help if the account is breached now." },
            { text: "Enable **Multi-Factor Authentication (MFA)** on all accounts.", isCorrect: true, explanation: "MFA requires a second proof (like a code from your phone), making the stolen password useless." },
            { text: "Use a security question like 'Mother's Maiden Name'.", isCorrect: false, explanation: "Security questions are often too easy for attackers to guess or find online." },
        ]
    },
    // Q4: Software Updates
    {
        topic: "Software Updates",
        scenario: "Your operating system keeps prompting you to install a critical security update, but you keep deferring it because it's inconvenient.",
        question: "By ignoring the software update, what primary cybersecurity vulnerability are you exposing yourself to?",
        options: [
            { text: "Slower internet speeds due to outdated features.", isCorrect: false, explanation: "Performance might be affected, but this isn't the main security risk." },
            { text: "Exploitation by attackers using publicly known flaws the update was meant to fix.", isCorrect: true, explanation: "Updates patch security holes. Ignoring them leaves you vulnerable to established attack methods." },
            { text: "The chance of losing your saved wallpapers and settings.", isCorrect: false, explanation: "Settings are usually preserved during updates." },
        ]
    },
    // Q5: Data Backup
    {
        topic: "Data Backup",
        scenario: "Your computer screen suddenly displays a message saying all your files are encrypted and demands a payment (Ransomware).",
        question: "What is the best way to recover your data without giving money to the criminals?",
        options: [
            { text: "Unplug the computer immediately and hope it reverses the encryption.", isCorrect: false, explanation: "Good first step to stop the spread, but it doesn't recover the locked data." },
            { text: "Restore your files from a recent, **offline backup** (e.g., an external hard drive).", isCorrect: true, explanation: "The only safe and reliable way to defeat ransomware is to wipe the infected system and restore from a clean backup." },
            { text: "Try to guess the decryption key repeatedly.", isCorrect: false, explanation: "This will not work, as ransomware uses powerful, randomly generated encryption." },
        ]
    },
    // Q6: VPN
    {
        topic: "VPN",
        scenario: "You are working remotely in a busy café and need to access sensitive company documents using the public Wi-Fi network.",
        question: "What essential security tool should you use to encrypt your connection and protect your data from other users on the network?",
        options: [
            { text: "A strong firewall on your laptop.", isCorrect: false, explanation: "A firewall protects against incoming threats, but doesn't encrypt your outgoing connection on public Wi-Fi." },
            { text: "A **Virtual Private Network (VPN)**.", isCorrect: true, explanation: "A VPN creates a secure, encrypted tunnel between your device and the company network, protecting data on untrusted networks." },
            { text: "A privacy-focused web browser.", isCorrect: false, explanation: "A secure browser helps, but it does not encrypt all network traffic originating from your device." },
        ]
    },
    // Q7: Social Engineering
    {
        topic: "Social Engineering",
        scenario: "A person calls you, claiming to be from your company's IT department, and urgently asks for your current password to 'fix a critical error' on your account.",
        question: "What type of attack is this, which relies on deceiving people to gain access to information?",
        options: [
            { text: "Zero-Day Exploit.", isCorrect: false, explanation: "A Zero-Day Exploit uses a technical software bug. This is a human attack." },
            { text: "A Denial of Service (DoS) attack.", isCorrect: false, explanation: "DoS attacks shut down services. This attack seeks credentials." },
            { text: "**Social Engineering** (specifically Pretexting).", isCorrect: true, explanation: "Social engineering manipulates people into breaking security procedures. Never give credentials over the phone." },
        ]
    },
    // Q8: Least Privilege
    {
        topic: "Least Privilege",
        scenario: "You are setting up a new server administrator account that needs to perform daily maintenance tasks but should not be able to delete critical system logs.",
        question: "Which security principle should you apply to limit the account's permissions to only what is necessary?",
        options: [
            { text: "Defense in Depth.", isCorrect: false, explanation: "Defense in Depth is about using multiple security layers." },
            { text: "The Principle of **Least Privilege**.", isCorrect: true, explanation: "Least Privilege dictates that a user or process should only have the minimum permissions required to perform its function." },
            { text: "Security by Obscurity.", isCorrect: false, explanation: "Relying on keeping something secret is a weak security method." },
        ]
    },
    // Q9: MFA Method Comparison
    {
        topic: "MFA Method Comparison",
        scenario: "For your most critical accounts, you are choosing between using SMS text messages or an Authenticator App (like Google or Microsoft) for MFA codes.",
        question: "Which MFA method is considered more resistant to modern hacking techniques (like SIM-swapping)?",
        options: [
            { text: "SMS Text Messages.", isCorrect: false, explanation: "SMS codes can be intercepted if an attacker tricks the carrier into transferring your phone number (SIM-swapping)." },
            { text: "The **Authenticator App**.", isCorrect: true, explanation: "App-based codes (TOTP) are generated locally on the device and are not sent over the public mobile network, making them much safer." },
            { text: "A static PIN provided to the service.", isCorrect: false, explanation: "A static PIN is easily compromised." },
        ]
    },
    // Q10: Zero Trust
    {
        topic: "Zero Trust",
        scenario: "Your organization is adopting a modern security model where every user, every device, and every network packet must be verified before access is granted, regardless of their location.",
        question: "What is the name of this security philosophy?",
        options: [
            { text: "Trust-But-Verify Model.", isCorrect: false, explanation: "This is an outdated concept." },
            { text: "The **Zero Trust** Model.", isCorrect: true, explanation: "Zero Trust requires strict verification for every access attempt, assuming 'never trust, always verify'." },
            { text: "Perimeter Security.", isCorrect: false, explanation: "This is a traditional model that trusts anyone inside the network." },
        ]
    }
];
