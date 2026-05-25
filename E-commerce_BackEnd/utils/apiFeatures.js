class ApiFeatures {
    constructor(mongooseQuery, queryString) {
        this.mongooseQuery = mongooseQuery;
        this.queryString = queryString;
    }

    filter(){}
    sort(){}
    limitFields(){}
    search(){}
    paginate(){}
}