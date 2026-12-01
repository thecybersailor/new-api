/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
// Reproduces the administrator expressions shown in the reported model cards.
export const deepseekPeakCondition = `(weekday("Asia/Shanghai") >= 1 && weekday("Asia/Shanghai") <= 5 && !( (month("Asia/Shanghai") == 1 && day("Asia/Shanghai") <= 3) || (month("Asia/Shanghai") == 2 && day("Asia/Shanghai") >= 5 && day("Asia/Shanghai") <= 13) || (month("Asia/Shanghai") == 4 && day("Asia/Shanghai") >= 3 && day("Asia/Shanghai") <= 5) || (month("Asia/Shanghai") == 5 && day("Asia/Shanghai") <= 5) || (month("Asia/Shanghai") == 6 && day("Asia/Shanghai") == 9) || (month("Asia/Shanghai") == 9 && day("Asia/Shanghai") == 15) || (month("Asia/Shanghai") == 10 && day("Asia/Shanghai") <= 7) ) && ((hour("Asia/Shanghai") >= 9 && hour("Asia/Shanghai") < 12) || (hour("Asia/Shanghai") >= 14 && hour("Asia/Shanghai") < 18)))`
export const deepseekFlashExpression = `${deepseekPeakCondition} ? tier("peak", (p * 2 + cr * 0.04 + c * 8) / 7.3) : tier("off_peak", (p * 1 + cr * 0.02 + c * 4) / 7.3)`
export const deepseekProExpression = `${deepseekPeakCondition} ? tier("peak", (p * 9 + cr * 0.30 + c * 27) / 7.3) : tier("off_peak", (p * 4.5 + cr * 0.15 + c * 13.5) / 7.3)`
