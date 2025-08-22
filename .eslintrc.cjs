module.exports = {
    env: {
        node: true,
        'vue/setup-compiler-macros': true, // script setup 사용시 defineProps를 import하지 않아도 사용 가능
    },
    extends: [
        'plugin:@typescript-eslint/recommended',
        'eslint:recommended',
        'plugin:vue/vue3-recommended',
        '@vue/eslint-config-airbnb',
        '@vue/airbnb',
        'plugin:prettier/recommended',
        // 'prettier',
        'plugin:import/recommended',
        '@vue/prettier',
    ],
    parserOptions: {
        parser: require.resolve('@typescript-eslint/parser'),
        // extraFileExtensions: ['.vue'],
        // ecmaFeatures: {
        //     jsx: true
        // }
    },
    plugins: ['vue','import','@typescript-eslint'],

    rules: {
        '@typescript-eslint/no-explicit-any': 'off', // any 타입 금지
        'vue/multi-word-component-names': 'off',    // 컴포넌트 생성시 2가지 단어이상의 조합으로 사용
        // 'import/extensions': 'off', // 파일 확장자를 명시적으로 지정하지 않아도 되도록 함
        'import/no-unresolved': 'off', // 해결할 수 없는 import 경로에 대한 경고 무시
        // 'import/no-extraneous-dependencies': 'off', // package.json에 없는 패키지를 import할 때 에러 무시
        "@typescript-eslint/no-unused-vars": ["error"],
        "no-unused-vars": "off",
        'vue/no-unused-components': 'off', // 사용하지 않은 컴포넌트
        'prefer-destructuring': 'off', // 구조 분해 권장
        'import/prefer-default-export': 'off', // 단일 export가 아니어도 되도록 함
        'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
        'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
        'import/no-cycle': [2, { maxDepth: 1 }], // Dependency cycle detected. 에러 방지
        // import 시 확장자 명시
        'import/extensions': [
            'error',
            'always',
            {
                mjs: "never",
                js: 'never',
                vue: 'always',
                jsx: 'always',
            },
        ],
        // 'import/no-extraneous-dependencies': ['error', {
        //   devDependencies: [
        //     '**/vite.config.ts', // Vite 설정 파일을 devDependencies에서 사용
        //   ],
        // }],
        // 'import/newline-after-import': 'off', // import 시 라인간에 간격 허용
        // 'no-param-reassign': 'off', // 매개 변수 수정하면 에러 비활성화
        'vuejs-accessibility/click-events-have-key-events': 'off', // "클릭 이벤트를 가진 비대화형(non-interactive) 요소는 키보드 이벤트를 함께 제공해야 한다"
        'consistent-return': 'off', // async 함수인 경우 반드시 return 값을 반환해야함
        'no-else-return': [0,{ allowElseIf: true }],
    },
};