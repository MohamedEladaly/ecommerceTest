import {validationResult} from "express-validator";

export const vaildaterMiddelWare = (req, res,err,next) => {
    let errors = validationResult(req);
    if(errors === null) {
      return   res.status(400).json({errors: errors});
    }
    next()
}