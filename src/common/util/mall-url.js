export function malUrlInfo() {
    const result = {};
    result.base = 'http://localhost:8088';
    if (process.env.NODE_ENV === 'prod') {
        result.base = 'http://mall.narwal.com';
    } else if (process.env.NODE_ENV === 'pre') {
        result.base = 'http://ppc.narwaltech.com';
    } else if (process.env.NODE_ENV === 'test') {
        result.base = 'https://ctest-pc.narwaltech.com';
    }
    return result;
}

export function overseaMallUrl() {
    const result = {};
    result.base = 'http://localhost:8588';
    if (process.env.NODE_ENV === 'prod') {
        result.base = 'https://admin.narwaltech.com';
    } else if (process.env.NODE_ENV === 'pre') {
        result.base = 'https://padm.narwaltech.com';
    } else if (process.env.NODE_ENV === 'test') {
        result.base = 'https://padm.narwaltech.com';
    }
    return result;
}

export default function(serialNumber) {
    return `${malUrlInfo().base}/email-link/${serialNumber}/product`;
}
