import nextVitals from "eslint-config-next/core-web-vitals"
import nextTypescript from "eslint-config-next/typescript"
import prettierRecommended from "eslint-plugin-prettier/recommended"

const eslintConfig = [
  ...nextVitals,
  ...nextTypescript,
  prettierRecommended,
  { ignores: [".next/**", ".open-next/**", ".wrangler/**", "next-env.d.ts", "src/apis/generated/**"] },
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "off",
      // 작은 고정 그림과 다른 서버의 아이템 그림뿐이라 next/image를 쓰지 않는다
      "@next/next/no-img-element": "off"
    }
  }
]

export default eslintConfig
