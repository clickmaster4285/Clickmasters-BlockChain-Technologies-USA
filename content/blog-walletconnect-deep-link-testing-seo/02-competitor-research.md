# 02 · Competitor and SERP research

Searches (16 Dec 2026, web search tool): "WalletConnect deep linking mobile wallet not returning to app", "Reown AppKit React Native redirect native universal linkMode metadata", "WalletConnect mobile linking specification universal link deep link wc uri", "React Native WalletConnect deep link testing iOS Android". No ranking positions or traffic data available; none claimed.

| Result type | Examples | Gap |
|---|---|---|
| Official SDK docs | WalletConnect "Mobile Linking" per platform (iOS, Android, RN, Flutter); Reown Link Mode; AppKit troubleshooting; wallet best practices | Written for wallet builders or for configuration; no dApp-side test plan, no lifecycle failure matrix |
| Issue trackers / forums | Apple Developer Forums thread 773454 ("Deep Linking Fails on First Attempt"), MetaMask mobile issue 3965, RainbowKit issue 1336, Moralis forum | Symptoms without systematic diagnosis |
| Third-party docs | OneKey mobile deeplinks | Wallet-specific |
| Tutorials | LogRocket React Native deep linking | Generic deep links, not wallet handoff |

Search results do not include a single end-to-end guide to testing the WalletConnect handoff on iOS and Android. Gap filled: the return link carries no result (relay vs Link Mode), platform lifecycle delivery tables, React Native init order and dedupe, a five-state transaction-safety table, a 17-case failure matrix with logging and reproduction, a QA plan and a troubleshooting checklist.
