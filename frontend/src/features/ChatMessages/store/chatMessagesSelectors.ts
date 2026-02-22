import type {RootState} from '../../../app/store.ts';

export const selectMessages = (state: RootState) => state.messages.items;
export const selectFetchLoading = (state: RootState) => state.messages.fetchLoading;
export const selectAddLoading = (state: RootState) => state.messages.addLoading;