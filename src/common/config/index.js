module.exports = {
    dev: {
        NODE_ENV: '"dev"',
        ADMIN: '"/admin"',
        BASE: '"/base"',
        USER: '"/api"',
        ECHAT_URL: '"https://ctest-h5.narwaltech.com"',
        ACTIVITY_URL: '"https://ctest-act.narwaltech.com"'
    },
    test: {
        NODE_ENV: '"test"',
        ADMIN: '"/admin-api"',
        BASE: '"/api/narwal-mall-cbase-applets"',
        USER: '"/api"',
        ECHAT_URL: '"https://ctest-h5.narwaltech.com"',
        ACTIVITY_URL: '"https://ctest-act.narwaltech.com"'
    },
    pre: {
        NODE_ENV: '"pre"',
        ADMIN: '"/admin-api"',
        BASE: '"/api/narwal-mall-cbase-applets"',
        USER: '"/api"',
        ECHAT_URL: '"https://ctest-h5.narwaltech.com"',
        ACTIVITY_URL: '"https://ctest-act.narwaltech.com"'
    },
    prod: {
        NODE_ENV: '"prod"',
        ADMIN: '"/admin-api"',
        BASE: '"/api/narwal-mall-cbase-applets"',
        USER: '"/api"',
        ECHAT_URL: '"https://store.narwal.com/h5"',
        ACTIVITY_URL: '"https://activity.narwaltech.com"'
    }
};
