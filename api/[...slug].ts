import {attachErrorHandlers, createBaseApp} from '../serverApp';

const app = createBaseApp();
attachErrorHandlers(app);

export default app;
