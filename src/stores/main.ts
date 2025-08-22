import { defineStore, acceptHMRUpdate } from 'pinia'

export const useMainStore = defineStore('main', {
    state: () => {
        return {
            isChangeData: false,
            isShowMenu: false,
            currentTheme: '',
            activeApiCount: 0, // 현재 호출중인 api 수
        }
    },
    getters: {
        getTheme(state) {
            return state.currentTheme
        },
        isLoadingSpinner: state => state.activeApiCount > 0,
    },
    actions: {
        startRequest() {
            this.activeApiCount += 1
        },
        endRequest() {
            if (this.activeApiCount > 0) {
                this.activeApiCount -= 1
            }
        },
        fetchIsShowMenu(isShowMenu: boolean) {
            this.isShowMenu = isShowMenu
        },
        setTheme(theme: string) {
            this.currentTheme = theme
        },
        onChangeData(isChange: boolean) {
            this.isChangeData = isChange
        },
    },
})

if (import.meta.hot) {
    // HMR
    import.meta.hot.accept(acceptHMRUpdate(useMainStore, import.meta.hot))
}
