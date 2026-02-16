export const layoutStylesConfig: Record<string, { headerStyles: any, layoutBg: string }> = {
    '/utown/main': {
        headerStyles: { themeColor: 'white', isNotifications: true, bellColor: 'white', isBtnBack: false, gapColorWithText: 0 },
        layoutBg: 'linear-gradient(76.13deg, #5FD3F8 4.97%, #3471F5 52.98%, #E467F1 100%)'
    },
    '/utown/favourites': {
        headerStyles: { themeColor: 'black', isNotifications: true, bellColor: '#8D8D8D', isBtnBack: true, isAnotherLogoIcon: true, gapColorWithText: 0 },
        layoutBg: 'white'
    },
    '/utown/profile': {
        headerStyles: { themeColor: 'white', isNotifications: true, bellColor: 'white', isBtnBack: false, gapColorWithText: 0 },
        layoutBg: '#323232'
    },
    '/utown/profile/account-settings': {
        headerStyles: { themeColor: 'white', isNotifications: true, isBtnBack: true, bellColor: 'white', gapColorWithText: 0 },
        layoutBg: '#323232'
    },
    '/utown/profile/contact-support': {
        headerStyles: { themeColor: 'white', isNotifications: true, isBtnBack: true, bellColor: 'white', gapColorWithText: 0 },
        layoutBg: '#323232'
    },
    '/utown/profile/information': {
        headerStyles: { themeColor: 'white', isNotifications: true, isBtnBack: true },
        layoutBg: '#323232'
    },
    '/utown/profile/account-settings/edit': {
        headerStyles: { isNotifications: false, isBtnBack: true, isAnotherLogoIcon: true },
        layoutBg: 'white'
    },
    '/utown/profile/account-settings/update-password': {
        headerStyles: { isNotifications: false, isBtnBack: true, isAnotherLogoIcon: true },
        layoutBg: 'white'
    },
}
