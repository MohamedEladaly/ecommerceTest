import express from 'express';
import dotenv from 'dotenv';
import morgan from 'morgan';
import { dbConnection } from "./DB/dbConnection.js";
import CategoryRoute from "./src/routes/category.route.js";
import { globalError } from "./middelWare/errorMiddelware.js";
import ApiError from './utils/apiError.js';
import SubCategoryRouter from "./src/routes/subCategory.route.js";
import BrandRoute from "./src/routes/brand.route.js";
import ProductRouter from "./src/routes/product.route.js";


dotenv.config();
const app = express();
dbConnection();
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
    console.log(`node ${process.env.NODE_ENV.toString()}`);
}
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

app.use('/api/categories', CategoryRoute);
app.use('/api/subcategories', SubCategoryRouter);
app.use('/api/brand', BrandRoute);
app.use('/api/product', ProductRouter);



app.use(globalError);

const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
    console.log(`Express server started at port ${PORT}`);
});

process.on('unhandledRejection', (err) => {
    console.error(`UnhandledRejection Errors: ${err.name} | ${err.message}`);
    // server.close(() => {
    //     console.error(`Shutting down....`);
    //     process.exit(1);
    // });
});
