// ===== 主题定义 =====
        const THEMES = {
            macaron: {
                name: '经典色系',
                desc: '柔和粉彩，清新甜美',
                headerGradient1: '#667eea',
                headerGradient2: '#764ba2',
                accent: '#667eea',
                accentHover: '#5a6fd6',
                accentLightBg: '#eef2ff',
                accentTagBg: 'rgba(102, 126, 234, 0.1)',
                accentTagText: '#667eea',
                accentSelectBg: '#e0e7ff',
                accentSelectText: '#4f46e5',
                bgPrimary: '#f5f7fa',
                bgSecondary: '#ffffff',
                bgTertiary: '#f9fafb',
                bgQuaternary: '#f3f4f6',
                textPrimary: '#1f2937',
                textSecondary: '#6b7280',
                borderColor: '#e5e7eb',
                shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                shadowLg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                statusTodo: '#5B8FF9',
                statusProcessing: '#FAAD14',
                statusDone: '#52C41A',
                statusProcessingBg: '#fff3e0',
                priorityHigh: '#FF4D4F',
                priorityMedium: '#FAAD14',
                priorityLow: '#52C41A',
                priorityHighBg: '#ffccc7',
                priorityHighText: '#cf1322',
                priorityMediumBg: '#ffe7ba',
                priorityMediumText: '#d46b08',
                priorityLowBg: '#d9f7be',
                priorityLowText: '#389e0d',
                btnSuccessBg: '#52C41A',
                btnSuccessHover: '#73d13d',
                btnDangerBg: '#ff4d4f',
                btnDangerHover: '#ff7875',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(0, 0, 0, 0.5)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#333',
                scrollbarTrack: '#f9fafb',
                scrollbarThumb: '#e5e7eb',
                scrollbarThumbHover: '#6b7280',
                categoryColors: [
                    '#FFB6C1', '#FFD1DC', '#E6B8E6', '#D1C4E9',
                    '#C5CAE9', '#BBDEFB', '#B2DFDB', '#C8E6C9',
                    '#F0F4C3', '#FFECB3', '#FFE0B2', '#FFCDD2'
                ]
            },
            retro: {
                name: '复古',
                desc: '经典怀旧，沉稳典雅',
                headerGradient1: '#8B6914',
                headerGradient2: '#5C4033',
                accent: '#8B6914',
                accentHover: '#7A5C12',
                accentLightBg: '#fdf6e3',
                accentTagBg: 'rgba(139, 105, 20, 0.1)',
                accentTagText: '#8B6914',
                accentSelectBg: '#f5e6c8',
                accentSelectText: '#6B4F1A',
                bgPrimary: '#f9f5ef',
                bgSecondary: '#fffdf7',
                bgTertiary: '#f5f0e8',
                bgQuaternary: '#ede6d8',
                textPrimary: '#3e2c1c',
                textSecondary: '#7a6b5d',
                borderColor: '#e0d5c5',
                shadow: '0 4px 6px -1px rgba(62, 44, 28, 0.08), 0 2px 4px -1px rgba(62, 44, 28, 0.05)',
                shadowLg: '0 10px 15px -3px rgba(62, 44, 28, 0.1), 0 4px 6px -2px rgba(62, 44, 28, 0.06)',
                statusTodo: '#B8860B',
                statusProcessing: '#CD853F',
                statusDone: '#6B8E23',
                statusProcessingBg: '#fdf6e3',
                priorityHigh: '#8B4513',
                priorityMedium: '#CD853F',
                priorityLow: '#6B8E23',
                priorityHighBg: '#f5e0cc',
                priorityHighText: '#8B4513',
                priorityMediumBg: '#f5e6c8',
                priorityMediumText: '#8B6914',
                priorityLowBg: '#e8f0d8',
                priorityLowText: '#4a6b1a',
                btnSuccessBg: '#6B8E23',
                btnSuccessHover: '#7da028',
                btnDangerBg: '#8B4513',
                btnDangerHover: '#a0522d',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(62, 44, 28, 0.5)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#5C4033',
                scrollbarTrack: '#f5f0e8',
                scrollbarThumb: '#e0d5c5',
                scrollbarThumbHover: '#7a6b5d',
                categoryColors: [
                    '#D2A679', '#C4956A', '#B8860B', '#A0785A',
                    '#8B7355', '#CD853F', '#DEB887', '#DAA520',
                    '#BC8F8F', '#C4A882', '#BDB76B', '#A0926B'
                ]
            },
            diary: {
                name: '日记本',
                desc: '温馨纸张，记录生活',
                headerGradient1: '#5c4033',
                headerGradient2: '#8b7355',
                accent: '#5c4033',
                accentHover: '#4a3023',
                accentLightBg: '#f5ebe3',
                accentTagBg: 'rgba(92, 64, 51, 0.1)',
                accentTagText: '#5c4033',
                accentSelectBg: '#e8dcc8',
                accentSelectText: '#4a3023',
                bgPrimary: '#fdfbf7',
                bgSecondary: '#ffffff',
                bgTertiary: '#f5ebe3',
                bgQuaternary: '#e8dcc8',
                textPrimary: '#5c4033',
                textSecondary: '#8b7355',
                borderColor: '#d4c4b0',
                shadow: '0 4px 6px -1px rgba(92, 64, 51, 0.08), 0 2px 4px -1px rgba(92, 64, 51, 0.05)',
                shadowLg: '0 10px 15px -3px rgba(92, 64, 51, 0.1), 0 4px 6px -2px rgba(92, 64, 51, 0.06)',
                statusTodo: '#5c4033',
                statusProcessing: '#b8860b',
                statusDone: '#6b8e23',
                statusProcessingBg: '#f5ebe3',
                priorityHigh: '#8b4513',
                priorityMedium: '#b8860b',
                priorityLow: '#6b8e23',
                priorityHighBg: '#f5e0cc',
                priorityHighText: '#8b4513',
                priorityMediumBg: '#f5ebe3',
                priorityMediumText: '#5c4033',
                priorityLowBg: '#e8f0d8',
                priorityLowText: '#4a6b1a',
                btnSuccessBg: '#6b8e23',
                btnSuccessHover: '#7da028',
                btnDangerBg: '#8b4513',
                btnDangerHover: '#a0522d',
                btnSecondaryBg: 'rgba(92, 64, 51, 0.1)',
                btnSecondaryHover: 'rgba(92, 64, 51, 0.18)',
                modalOverlayBg: 'rgba(92, 64, 51, 0.5)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#5c4033',
                scrollbarTrack: '#f5ebe3',
                scrollbarThumb: '#d4c4b0',
                scrollbarThumbHover: '#8b7355',
                categoryColors: [
                    '#5c4033', '#8b7355', '#b8860b', '#cd853f',
                    '#a0522d', '#d2691e', '#deb887', '#f5deb3',
                    '#bc8f8f', '#dda0dd', '#9370db', '#8b4513'
                ]
            },
            dark: {
                name: '暗色',
                desc: '经典深蓝，护眼舒适',
                headerGradient1: '#1e293b',
                headerGradient2: '#334155',
                accent: '#60a5fa',
                accentHover: '#3b82f6',
                accentLightBg: 'rgba(96, 165, 250, 0.12)',
                accentTagBg: 'rgba(96, 165, 250, 0.15)',
                accentTagText: '#93c5fd',
                accentSelectBg: 'rgba(96, 165, 250, 0.15)',
                accentSelectText: '#93c5fd',
                bgPrimary: '#0f172a',
                bgSecondary: '#1e293b',
                bgTertiary: '#334155',
                bgQuaternary: '#1a2332',
                textPrimary: '#f1f5f9',
                textSecondary: '#94a3b8',
                borderColor: '#475569',
                shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.4), 0 2px 4px -1px rgba(0, 0, 0, 0.3)',
                shadowLg: '0 10px 15px -3px rgba(0, 0, 0, 0.5), 0 4px 6px -2px rgba(0, 0, 0, 0.4)',
                statusTodo: '#60a5fa',
                statusProcessing: '#fbbf24',
                statusDone: '#4ade80',
                statusProcessingBg: 'rgba(251, 191, 36, 0.1)',
                priorityHigh: '#f87171',
                priorityMedium: '#fbbf24',
                priorityLow: '#4ade80',
                priorityHighBg: 'rgba(248, 113, 113, 0.15)',
                priorityHighText: '#fca5a5',
                priorityMediumBg: 'rgba(251, 191, 36, 0.15)',
                priorityMediumText: '#fde68a',
                priorityLowBg: 'rgba(74, 222, 128, 0.15)',
                priorityLowText: '#86efac',
                btnSuccessBg: '#4ade80',
                btnSuccessHover: '#22c55e',
                btnDangerBg: '#f87171',
                btnDangerHover: '#ef4444',
                btnSecondaryBg: 'rgba(255,255,255,0.1)',
                btnSecondaryHover: 'rgba(255,255,255,0.18)',
                modalOverlayBg: 'rgba(0, 0, 0, 0.7)',
                swatchBorder: 'rgba(255,255,255,0.1)',
                swatchSelectedBorder: '#f1f5f9',
                scrollbarTrack: '#1e293b',
                scrollbarThumb: '#475569',
                scrollbarThumbHover: '#64748b',
                categoryColors: [
                    '#60a5fa', '#3b82f6', '#1e40af', '#0369a1',
                    '#06b6d4', '#14b8a6', '#4ade80', '#22c55e',
                    '#fbbf24', '#f97316', '#f472b6', '#ec4899'
                ]
            },
            warm: {
                name: '暖色',
                desc: '温馨暖调，柔和舒适',
                headerGradient1: '#e07a5f',
                headerGradient2: '#c1666b',
                accent: '#e07a5f',
                accentHover: '#d4694e',
                accentLightBg: '#fef3f0',
                accentTagBg: 'rgba(224, 122, 95, 0.1)',
                accentTagText: '#e07a5f',
                accentSelectBg: '#fde0d8',
                accentSelectText: '#c0553f',
                bgPrimary: '#faf6f3',
                bgSecondary: '#fffcfa',
                bgTertiary: '#f7f0eb',
                bgQuaternary: '#f0e6df',
                textPrimary: '#3d2c2c',
                textSecondary: '#8a7272',
                borderColor: '#e8d5cc',
                shadow: '0 4px 6px -1px rgba(61, 44, 44, 0.08), 0 2px 4px -1px rgba(61, 44, 44, 0.05)',
                shadowLg: '0 10px 15px -3px rgba(61, 44, 44, 0.1), 0 4px 6px -2px rgba(61, 44, 44, 0.06)',
                statusTodo: '#e07a5f',
                statusProcessing: '#f2a65a',
                statusDone: '#81b29a',
                statusProcessingBg: '#fef8f0',
                priorityHigh: '#e07a5f',
                priorityMedium: '#f2a65a',
                priorityLow: '#81b29a',
                priorityHighBg: '#fde0d8',
                priorityHighText: '#c0553f',
                priorityMediumBg: '#fef0e0',
                priorityMediumText: '#c08030',
                priorityLowBg: '#e0f5ec',
                priorityLowText: '#4a8a6a',
                btnSuccessBg: '#81b29a',
                btnSuccessHover: '#6fa08a',
                btnDangerBg: '#e07a5f',
                btnDangerHover: '#d4694e',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(61, 44, 44, 0.5)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#5c3d3d',
                scrollbarTrack: '#f7f0eb',
                scrollbarThumb: '#e8d5cc',
                scrollbarThumbHover: '#8a7272',
                categoryColors: [
                    '#f4a261', '#e9c46a', '#e76f51', '#2a9d8f',
                    '#e07a5f', '#f2a65a', '#81b29a', '#c1666b',
                    '#d4a574', '#e8b4b8', '#a7c4bc', '#f0c987'
                ]
            },
            
            forest: {
                name: '森林',
                desc: '清新自然，绿意盎然',
                headerGradient1: '#134e5e',
                headerGradient2: '#71b280',
                accent: '#52b788',
                accentHover: '#40916c',
                accentLightBg: '#d8f3dc',
                accentTagBg: 'rgba(82, 183, 136, 0.1)',
                accentTagText: '#52b788',
                accentSelectBg: '#d1fae5',
                accentSelectText: '#2d6a4f',
                bgPrimary: '#f0fdf4',
                bgSecondary: '#ffffff',
                bgTertiary: '#f0fdf4',
                bgQuaternary: '#dcfce7',
                textPrimary: '#14532d',
                textSecondary: '#527f6a',
                borderColor: '#bbf7d0',
                shadow: '0 4px 6px -1px rgba(20, 83, 45, 0.1), 0 2px 4px -1px rgba(20, 83, 45, 0.06)',
                shadowLg: '0 10px 15px -3px rgba(20, 83, 45, 0.1), 0 4px 6px -2px rgba(20, 83, 45, 0.05)',
                statusTodo: '#2563eb',
                statusProcessing: '#f59e0b',
                statusDone: '#16a34a',
                statusProcessingBg: '#fefce8',
                priorityHigh: '#dc2626',
                priorityMedium: '#f59e0b',
                priorityLow: '#16a34a',
                priorityHighBg: '#fee2e2',
                priorityHighText: '#b91c1c',
                priorityMediumBg: '#fefce8',
                priorityMediumText: '#d97706',
                btnPrimaryBg: '#52b788',
                btnPrimaryHover: '#40916c',
                btnSuccessBg: '#16a34a',
                btnSuccessHover: '#15803d',
                btnDangerBg: '#dc2626',
                btnDangerHover: '#b91c1c',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(20, 83, 45, 0.5)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#166534',
                scrollbarTrack: '#dcfce7',
                scrollbarThumb: '#bbf7d0',
                scrollbarThumbHover: '#527f6a',
                categoryColors: [
                    '#52b788', '#86efac', '#166534', '#15803d',
                    '#22c55e', '#4ade80', '#818cf8', '#a78bfa',
                    '#6366f1', '#8b5cf6', '#f472b6', '#fb7185'
                ]
            },
            ocean: {
                name: '海洋',
                desc: '深邃宁静，蓝色幻想',
                headerGradient1: '#0c4a6e',
                headerGradient2: '#164e63',
                accent: '#0ea5e9',
                accentHover: '#0284c7',
                accentLightBg: '#f0f9ff',
                accentTagBg: 'rgba(14, 165, 233, 0.1)',
                accentTagText: '#0ea5e9',
                accentSelectBg: '#e0f2fe',
                accentSelectText: '#0369a1',
                bgPrimary: '#f0f9ff',
                bgSecondary: '#ffffff',
                bgTertiary: '#f0f9ff',
                bgQuaternary: '#e0f2fe',
                textPrimary: '#0c4a6e',
                textSecondary: '#075985',
                borderColor: '#bae6fd',
                shadow: '0 4px 6px -1px rgba(12, 74, 110, 0.1), 0 2px 4px -1px rgba(12, 74, 110, 0.06)',
                shadowLg: '0 10px 15px -3px rgba(12, 74, 110, 0.1), 0 4px 6px -2px rgba(12, 74, 110, 0.05)',
                statusTodo: '#0ea5e9',
                statusProcessing: '#f59e0b',
                statusDone: '#10b981',
                statusProcessingBg: '#fefce8',
                priorityHigh: '#ef4444',
                priorityMedium: '#f59e0b',
                priorityLow: '#10b981',
                priorityHighBg: '#fee2e2',
                priorityHighText: '#dc2626',
                priorityMediumBg: '#fefce8',
                priorityMediumText: '#d97706',
                btnPrimaryBg: '#0ea5e9',
                btnPrimaryHover: '#0284c7',
                btnSuccessBg: '#10b981',
                btnSuccessHover: '#059669',
                btnDangerBg: '#ef4444',
                btnDangerHover: '#dc2626',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(12, 74, 110, 0.5)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#075985',
                scrollbarTrack: '#e0f2fe',
                scrollbarThumb: '#bae6fd',
                scrollbarThumbHover: '#075985',
                categoryColors: [
                    '#0ea5e9', '#38bdf8', '#0284c7', '#0369a1',
                    '#60a5fa', '#93c5fd', '#06b6d4', '#22d3ee',
                    '#10b981', '#34d399', '#8b5cf6', '#a78bfa'
                ]
            },
            vintageLetter: {
                name: '复古书信',
                desc: '古典优雅，岁月沉淀',
                headerGradient1: '#C1867A',
                headerGradient2: '#D9A679',
                accent: '#C1867A',
                accentHover: '#a86d62',
                accentLightBg: '#F5E9E3',
                accentTagBg: 'rgba(193, 134, 122, 0.1)',
                accentTagText: '#C1867A',
                accentSelectBg: '#E8D3C7',
                accentSelectText: '#9a5a4f',
                bgPrimary: '#F5E9E3',
                bgSecondary: '#F7F0E6',
                bgTertiary: '#E8D3C7',
                bgQuaternary: '#E3E8D9',
                textPrimary: '#5C4033',
                textSecondary: '#7a6b5d',
                borderColor: '#D4B8B8',
                shadow: '0 4px 6px -1px rgba(92, 64, 51, 0.1), 0 2px 4px -1px rgba(92, 64, 51, 0.06)',
                shadowLg: '0 10px 15px -3px rgba(92, 64, 51, 0.1), 0 4px 6px -2px rgba(92, 64, 51, 0.05)',
                statusTodo: '#8CA3A5',
                statusProcessing: '#D9A679',
                statusDone: '#A3B8A5',
                statusProcessingBg: '#F5E9E3',
                priorityHigh: '#C1867A',
                priorityMedium: '#D9A679',
                priorityLow: '#A3B8A5',
                priorityHighBg: '#F5E9E3',
                priorityHighText: '#9a5a4f',
                priorityMediumBg: '#F5E9E3',
                priorityMediumText: '#b8860b',
                btnPrimaryBg: '#C1867A',
                btnPrimaryHover: '#a86d62',
                btnSuccessBg: '#A3B8A5',
                btnSuccessHover: '#8a9f90',
                btnDangerBg: '#C1867A',
                btnDangerHover: '#a86d62',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(92, 64, 51, 0.5)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#5C4033',
                scrollbarTrack: '#E8D3C7',
                scrollbarThumb: '#D4B8B8',
                scrollbarThumbHover: '#7a6b5d',
                categoryColors: [
                    '#E8D3C7', '#D4B8B8', '#C9D4C6', '#A3B8A5',
                    '#B8A9C6', '#D9A679', '#8CA3A5', '#F5E9E3',
                    '#C1867A', '#E3E8D9', '#D4E6D4', '#E6E8D9'
                ]
            },
            dreamy: {
                name: '朦胧白日梦',
                desc: '轻柔梦幻，如梦似幻',
                headerGradient1: '#F5E6E8',
                headerGradient2: '#E2F0F7',
                accent: '#B8A9C6',
                accentHover: '#9f8bb8',
                accentLightBg: '#F5E6E8',
                accentTagBg: 'rgba(184, 169, 198, 0.1)',
                accentTagText: '#B8A9C6',
                accentSelectBg: '#E8DAFF',
                accentSelectText: '#8b6da6',
                bgPrimary: '#F7F0E6',
                bgSecondary: '#FFFFFF',
                bgTertiary: '#F5E6E8',
                bgQuaternary: '#E2F0F7',
                textPrimary: '#4a4a5c',
                textSecondary: '#7a7a8e',
                borderColor: '#E8DAFF',
                shadow: '0 4px 6px -1px rgba(74, 74, 92, 0.08), 0 2px 4px -1px rgba(74, 74, 92, 0.05)',
                shadowLg: '0 10px 15px -3px rgba(74, 74, 92, 0.08), 0 4px 6px -2px rgba(74, 74, 92, 0.05)',
                statusTodo: '#E2F0F7',
                statusProcessing: '#F0EBD8',
                statusDone: '#D4E6D4',
                statusProcessingBg: '#F0EBD8',
                priorityHigh: '#FFE8F0',
                priorityMedium: '#F0EBD8',
                priorityLow: '#D4E6D4',
                priorityHighBg: '#F5E6E8',
                priorityHighText: '#c47a8e',
                priorityMediumBg: '#F0EBD8',
                priorityMediumText: '#a08a6b',
                btnPrimaryBg: '#B8A9C6',
                btnPrimaryHover: '#9f8bb8',
                btnSuccessBg: '#D4E6D4',
                btnSuccessHover: '#b8c9b8',
                btnDangerBg: '#F5E6E8',
                btnDangerHover: '#e8d0d4',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(74, 74, 92, 0.4)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#4a4a5c',
                scrollbarTrack: '#F5E6E8',
                scrollbarThumb: '#E8DAFF',
                scrollbarThumbHover: '#7a7a8e',
                categoryColors: [
                    '#F5E6E8', '#E2F0F7', '#F0EBD8', '#E8DAFF',
                    '#D4E6D4', '#FFE8F0', '#D4F1F9', '#E6F9D1',
                    '#F7F0E6', '#E6E6FA', '#B8A9C6', '#C9D4C6'
                ]
            },
            candyShop: {
                name: '梦幻甜点屋',
                desc: '甜蜜轻盈，充满空气感',
                headerGradient1: '#FFB7C5',
                headerGradient2: '#CDC1FF',
                accent: '#FFB7C5',
                accentHover: '#ff94ab',
                accentLightBg: '#FFF0F3',
                accentTagBg: 'rgba(255, 183, 197, 0.1)',
                accentTagText: '#FFB7C5',
                accentSelectBg: '#FFF0F3',
                accentSelectText: '#d66b82',
                bgPrimary: '#FFFFF0',
                bgSecondary: '#FFFFFF',
                bgTertiary: '#FFF5F5',
                bgQuaternary: '#F0FFF0',
                textPrimary: '#4a3728',
                textSecondary: '#8a7a6a',
                borderColor: '#FFDAC1',
                shadow: '0 4px 6px -1px rgba(74, 55, 40, 0.08), 0 2px 4px -1px rgba(74, 55, 40, 0.05)',
                shadowLg: '0 10px 15px -3px rgba(74, 55, 40, 0.08), 0 4px 6px -2px rgba(74, 55, 40, 0.05)',
                statusTodo: '#A2E1FF',
                statusProcessing: '#FFDAC1',
                statusDone: '#C7F9CC',
                statusProcessingBg: '#FFF8E7',
                priorityHigh: '#FFB7C5',
                priorityMedium: '#FFFFD4',
                priorityLow: '#C7F9CC',
                priorityHighBg: '#FFF0F3',
                priorityHighText: '#d66b82',
                priorityMediumBg: '#FFFDE7',
                priorityMediumText: '#b8a82e',
                btnPrimaryBg: '#FFB7C5',
                btnPrimaryHover: '#ff94ab',
                btnSuccessBg: '#C7F9CC',
                btnSuccessHover: '#9ef5aa',
                btnDangerBg: '#FFB7C5',
                btnDangerHover: '#ff94ab',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(74, 55, 40, 0.4)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#4a3728',
                scrollbarTrack: '#FFF5F5',
                scrollbarThumb: '#FFDAC1',
                scrollbarThumbHover: '#8a7a6a',
                categoryColors: [
                    '#FFB7C5', '#FFDAC1', '#FFFFD4', '#C7F9CC',
                    '#B5EAD7', '#A2E1FF', '#CDC1FF', '#FFCFF1',
                    '#E4F5D1', '#F0E6FF', '#FFE4CC', '#FFF0F5'
                ]
            },
            bright: {
                name: '活力亮色',
                desc: '对比清晰，充满活力',
                headerGradient1: '#FF6B6B',
                headerGradient2: '#4ECDC4',
                accent: '#FF6B6B',
                accentHover: '#e55555',
                accentLightBg: '#FFF0F0',
                accentTagBg: 'rgba(255, 107, 107, 0.1)',
                accentTagText: '#FF6B6B',
                accentSelectBg: '#FFF0F0',
                accentSelectText: '#c44444',
                bgPrimary: '#FFFFFF',
                bgSecondary: '#FAFAFA',
                bgTertiary: '#F5F5F5',
                bgQuaternary: '#EEEEEE',
                textPrimary: '#2D3436',
                textSecondary: '#636E72',
                borderColor: '#E0E0E0',
                shadow: '0 4px 6px -1px rgba(45, 52, 54, 0.1), 0 2px 4px -1px rgba(45, 52, 54, 0.06)',
                shadowLg: '0 10px 15px -3px rgba(45, 52, 54, 0.1), 0 4px 6px -2px rgba(45, 52, 54, 0.05)',
                statusTodo: '#118AB2',
                statusProcessing: '#FFD166',
                statusDone: '#06D6A0',
                statusProcessingBg: '#FFFBE6',
                priorityHigh: '#FF6B6B',
                priorityMedium: '#FFD166',
                priorityLow: '#06D6A0',
                priorityHighBg: '#FFF0F0',
                priorityHighText: '#c44444',
                priorityMediumBg: '#FFFBE6',
                priorityMediumText: '#b8940a',
                btnPrimaryBg: '#FF6B6B',
                btnPrimaryHover: '#e55555',
                btnSuccessBg: '#06D6A0',
                btnSuccessHover: '#05bf8e',
                btnDangerBg: '#FF6B6B',
                btnDangerHover: '#e55555',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(45, 52, 54, 0.5)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#2D3436',
                scrollbarTrack: '#F5F5F5',
                scrollbarThumb: '#E0E0E0',
                scrollbarThumbHover: '#636E72',
                categoryColors: [
                    '#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0',
                    '#118AB2', '#EF476F', '#7BDFF2', '#9B5DE5',
                    '#00BBF9', '#F15BB5', '#FF8E72', '#FFD43B'
                ]
            },
            deepDark: {
                name: '酒红奢华',
                desc: '典雅深沉，贵族质感',
                headerGradient1: '#1a0a0a',
                headerGradient2: '#3d1515',
                accent: '#c94b4b',
                accentHover: '#b53a3a',
                accentLightBg: 'rgba(201, 75, 75, 0.12)',
                accentTagBg: 'rgba(201, 75, 75, 0.15)',
                accentTagText: '#d46a6a',
                accentSelectBg: 'rgba(201, 75, 75, 0.15)',
                accentSelectText: '#e8a0a0',
                bgPrimary: '#120a0a',
                bgSecondary: '#1a0f0f',
                bgTertiary: '#2d1515',
                bgQuaternary: '#150f0f',
                textPrimary: '#f5e6e6',
                textSecondary: '#a89090',
                borderColor: '#4a2a2a',
                shadow: '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -1px rgba(0, 0, 0, 0.4)',
                shadowLg: '0 10px 15px -3px rgba(0, 0, 0, 0.6), 0 4px 6px -2px rgba(0, 0, 0, 0.5)',
                statusTodo: '#8b7355',
                statusProcessing: '#d4a574',
                statusDone: '#6b8e6b',
                statusProcessingBg: 'rgba(212, 165, 116, 0.1)',
                priorityHigh: '#c94b4b',
                priorityMedium: '#d4a574',
                priorityLow: '#6b8e6b',
                priorityHighBg: 'rgba(201, 75, 75, 0.15)',
                priorityHighText: '#e8a0a0',
                priorityMediumBg: 'rgba(212, 165, 116, 0.1)',
                priorityMediumText: '#deb887',
                btnPrimaryBg: '#c94b4b',
                btnPrimaryHover: '#b53a3a',
                btnSuccessBg: '#6b8e6b',
                btnSuccessHover: '#5a7a5a',
                btnDangerBg: '#c94b4b',
                btnDangerHover: '#b53a3a',
                btnSecondaryBg: 'rgba(255,255,255,0.08)',
                btnSecondaryHover: 'rgba(255,255,255,0.15)',
                modalOverlayBg: 'rgba(0, 0, 0, 0.8)',
                swatchBorder: 'rgba(201, 75, 75, 0.3)',
                swatchSelectedBorder: '#c94b4b',
                scrollbarTrack: '#1a0f0f',
                scrollbarThumb: '#4a2a2a',
                scrollbarThumbHover: '#6a4a4a',
                categoryColors: [
                    '#c94b4b', '#a85555', '#8b4545', '#d4a574',
                    '#c4956a', '#a0785a', '#6b8e6b', '#5a7a5a',
                    '#deb887', '#bc8f8f', '#a87878', '#8b6b6b'
                ]
            },
            cyberpunk: {
                name: '赛博朋克',
                desc: '霓虹流光，未来科技',
                headerGradient1: '#0a0a1a',
                headerGradient2: '#1a0a2e',
                accent: '#ff00ff',
                accentHover: '#cc00cc',
                accentLightBg: 'rgba(255, 0, 255, 0.1)',
                accentTagBg: 'rgba(255, 0, 255, 0.15)',
                accentTagText: '#ff00ff',
                accentSelectBg: 'rgba(255, 0, 255, 0.1)',
                accentSelectText: '#ff66ff',
                bgPrimary: '#050510',
                bgSecondary: '#0a0a1a',
                bgTertiary: '#120a1f',
                bgQuaternary: '#080814',
                textPrimary: '#ffffff',
                textSecondary: '#a0a0c0',
                borderColor: '#330033',
                shadow: '0 0 10px rgba(255, 0, 255, 0.3), 0 4px 6px -1px rgba(0, 0, 0, 0.5)',
                shadowLg: '0 0 20px rgba(255, 0, 255, 0.4), 0 10px 15px -3px rgba(0, 0, 0, 0.6)',
                statusTodo: '#00ffff',
                statusProcessing: '#ff6600',
                statusDone: '#00ff66',
                statusProcessingBg: 'rgba(255, 102, 0, 0.1)',
                priorityHigh: '#ff0066',
                priorityMedium: '#ff6600',
                priorityLow: '#00ff66',
                priorityHighBg: 'rgba(255, 0, 102, 0.15)',
                priorityHighText: '#ff6699',
                priorityMediumBg: 'rgba(255, 102, 0, 0.1)',
                priorityMediumText: '#ffaa66',
                btnPrimaryBg: '#ff00ff',
                btnPrimaryHover: '#cc00cc',
                btnSuccessBg: '#00ff66',
                btnSuccessHover: '#00cc52',
                btnDangerBg: '#ff0066',
                btnDangerHover: '#cc0052',
                btnSecondaryBg: 'rgba(255, 0, 255, 0.1)',
                btnSecondaryHover: 'rgba(255, 0, 255, 0.2)',
                modalOverlayBg: 'rgba(0, 0, 0, 0.9)',
                swatchBorder: 'rgba(255, 0, 255, 0.5)',
                swatchSelectedBorder: '#ff00ff',
                scrollbarTrack: '#0a0a1a',
                scrollbarThumb: '#330033',
                scrollbarThumbHover: '#550055',
                categoryColors: [
                    '#ff00ff', '#00ffff', '#ff6600', '#00ff66',
                    '#ff0066', '#ffff00', '#00ccff', '#cc00ff',
                    '#ff9900', '#00ffcc', '#ff3399', '#66ffff'
                ]
            },
            watercolor: {
                name: '水彩调色盘',
                desc: '透明交融，艺术氛围',
                headerGradient1: '#FFCCCC',
                headerGradient2: '#CCCCFF',
                accent: '#FFCCCC',
                accentHover: '#ff9999',
                accentLightBg: '#FFF0F0',
                accentTagBg: 'rgba(255, 204, 204, 0.15)',
                accentTagText: '#FFCCCC',
                accentSelectBg: '#FFF0F0',
                accentSelectText: '#cc6666',
                bgPrimary: '#FFFFFF',
                bgSecondary: '#FFFCFC',
                bgTertiary: '#FFF5F5',
                bgQuaternary: '#F5FFFF',
                textPrimary: '#333344',
                textSecondary: '#7a7a8a',
                borderColor: '#FFCCCC',
                shadow: '0 4px 6px -1px rgba(255, 204, 204, 0.15), 0 2px 4px -1px rgba(255, 204, 204, 0.1)',
                shadowLg: '0 10px 15px -3px rgba(255, 204, 204, 0.15), 0 4px 6px -2px rgba(255, 204, 204, 0.1)',
                statusTodo: '#CCFFFF',
                statusProcessing: '#FFE4CC',
                statusDone: '#CCFFCC',
                statusProcessingBg: '#FFF8EE',
                priorityHigh: '#FFCCCC',
                priorityMedium: '#FFFFCC',
                priorityLow: '#CCFFCC',
                priorityHighBg: '#FFF0F0',
                priorityHighText: '#cc6666',
                priorityMediumBg: '#FFFFEE',
                priorityMediumText: '#aa9944',
                btnPrimaryBg: '#FFCCCC',
                btnPrimaryHover: '#ff9999',
                btnSuccessBg: '#CCFFCC',
                btnSuccessHover: '#99ff99',
                btnDangerBg: '#FFCCCC',
                btnDangerHover: '#ff9999',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(51, 51, 68, 0.4)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#333344',
                scrollbarTrack: '#FFF5F5',
                scrollbarThumb: '#FFCCCC',
                scrollbarThumbHover: '#ff9999',
                categoryColors: [
                    '#FFCCCC', '#FFE4CC', '#FFFFCC', '#CCFFCC',
                    '#CCFFFF', '#CCCCFF', '#FFCCFF', '#E6FFCC',
                    '#FFCCE6', '#E6CCFF', '#FFE6CC', '#E6FFFF'
                ]
            },
            cafe: {
                name: '午后咖啡馆',
                desc: '温暖慵懒，咖啡时光',
                headerGradient1: '#E8D3C7',
                headerGradient2: '#D9BBA9',
                accent: '#D4A5A5',
                accentHover: '#c18b8b',
                accentLightBg: '#FDF5F0',
                accentTagBg: 'rgba(212, 165, 165, 0.15)',
                accentTagText: '#D4A5A5',
                accentSelectBg: '#FDF5F0',
                accentSelectText: '#a87a7a',
                bgPrimary: '#F7F0E6',
                bgSecondary: '#FFFFFF',
                bgTertiary: '#F5EEE6',
                bgQuaternary: '#EDE4D8',
                textPrimary: '#4a3730',
                textSecondary: '#8a7268',
                borderColor: '#E8D3C7',
                shadow: '0 4px 6px -1px rgba(74, 55, 48, 0.08), 0 2px 4px -1px rgba(74, 55, 48, 0.05)',
                shadowLg: '0 10px 15px -3px rgba(74, 55, 48, 0.08), 0 4px 6px -2px rgba(74, 55, 48, 0.05)',
                statusTodo: '#E8D3C7',
                statusProcessing: '#FFF4BD',
                statusDone: '#C7D4C6',
                statusProcessingBg: '#FFFDE8',
                priorityHigh: '#D4A5A5',
                priorityMedium: '#D4C1A3',
                priorityLow: '#C7D4C6',
                priorityHighBg: '#FDF5F0',
                priorityHighText: '#a87a7a',
                priorityMediumBg: '#F5EEE6',
                priorityMediumText: '#9a7a68',
                btnPrimaryBg: '#D4A5A5',
                btnPrimaryHover: '#c18b8b',
                btnSuccessBg: '#C7D4C6',
                btnSuccessHover: '#a8b8a8',
                btnDangerBg: '#D4A5A5',
                btnDangerHover: '#c18b8b',
                btnSecondaryBg: 'rgba(255,255,255,0.2)',
                btnSecondaryHover: 'rgba(255,255,255,0.3)',
                modalOverlayBg: 'rgba(74, 55, 48, 0.4)',
                swatchBorder: 'transparent',
                swatchSelectedBorder: '#4a3730',
                scrollbarTrack: '#F5EEE6',
                scrollbarThumb: '#E8D3C7',
                scrollbarThumbHover: '#d4b8a7',
                categoryColors: [
                    '#F7F0E6', '#E8D3C7', '#D9BBA9', '#FFF4BD',
                    '#D4A5A5', '#C7D4C6', '#E6D4C7', '#F0E6FF',
                    '#D4C1A3', '#FFE8F0', '#D4B8B8', '#C9D4C6'
                ]
            }
        };

        // 默认分类（每个主题的默认分类名相同，颜色取主题色板前4个）
        const DEFAULT_CATEGORIES = [
            { id: 'work', name: '工作', colorIndex: 0 },
            { id: 'personal', name: '个人', colorIndex: 1 },
            { id: 'study', name: '学习', colorIndex: 2 },
            { id: 'health', name: '健康', colorIndex: 3 }
        ];

        class TodoApp {
            constructor() {
                this.tasks = [];
                this.categories = [];
                this.recurringPlans = [];
                this.quantGoals = [];
                this.goalPlans = [];
                this.planSections = [];
                this.expandedPlanSections = {};
                this.expandedGoalPlans = {};
                this.timerRecords = [];
                this.diaryEntries = [];
                this.activeTimer = null;
                this.pendingConfirmAction = null;
                this.statsRange = 'week';
                this.currentView = 'calendar';
                this.calendarView = 'month';
                this.listGrouping = 'status';
                this.currentDate = new Date();
                this.selectedDate = new Date();
                this.activeDayModalDate = null;
                this.currentTheme = 'macaron';
                
                // 筛选状态
                this.filters = {
                    search: '',
                    tags: [],
                    status: 'all',
                    priority: 'all',
                    category: 'all',
                    timeRange: 'all'
                };
                
                // 临时标签存储
                this.tempTags = [];
                this.tempStatus = 'todo';
                
                // 临时子任务存储
                this.tempSubtasks = [];
                
                // 侧边栏宽度
                this.sidebarWidth = parseInt(localStorage.getItem('sidebarWidth') || '320');
                
                // 拖拽状态
                this.isResizing = false;
                this.resizeStartX = 0;
                this.resizeStartWidth = 0;
                
                // 购物清单
                this.shoppingItems = [];
                this.shoppingCategories = [
                    { id: 'fresh', name: '生鲜', subcategories: ['肉类', '海鲜', '蔬菜', '水果'] },
                    { id: 'snacks', name: '零食', subcategories: ['糖果', '饼干', '坚果', '膨化食品'] },
                    { id: 'beverages', name: '饮料', subcategories: ['果汁', '茶饮料', '咖啡', '乳制品'] },
                    { id: 'daily', name: '日用品', subcategories: ['洗漱用品', '清洁用品', '纸巾'] },
                    { id: 'beauty', name: '美妆个护', subcategories: ['护肤', '彩妆', '香水', '洗护'] },
                    { id: 'clothes', name: '服装鞋包', subcategories: ['上衣', '裤子', '鞋子', '包包'] },
                    { id: 'digital', name: '数码家电', subcategories: ['手机配件', '电脑配件', '家电'] },
                    { id: 'home', name: '家居用品', subcategories: ['家具', '厨具', '装饰'] },
                    { id: 'baby', name: '母婴用品', subcategories: ['奶粉', '尿不湿', '玩具'] },
                    { id: 'sports', name: '运动户外', subcategories: ['运动装备', '户外用品'] },
                    { id: 'other', name: '其他', subcategories: [] }
                ];
                this.selectedShoppingCategory = 'all';
                this.selectedShoppingSubcategory = 'all';
                this.editingShoppingItemId = null;
                this.shoppingBudget = 0;
                this.showShoppingCategoriesManager = false;
                
                this.init();
            }

            async init() {
                await this.loadData();
                this.cleanupGeneratedRecurringTasks();
                this.applyTheme(this.currentTheme, false);
                this.setupKeyboardShortcuts();
                this.setupSidebarResizer();
                this.setupBackendLifecycle();
                this.restoreTimerRuntime();
                this.render();
            }

            cleanupGeneratedRecurringTasks() {
                const before = this.tasks.length;
                this.tasks = this.tasks.filter(task => task.source !== 'recurringPlan');
                if (this.tasks.length !== before) {
                    this.saveData();
                }
            }

            // 数据持久化
            getBackendUrl() {
                return window.location.protocol === 'http:' || window.location.protocol === 'https:' ? '/api/data' : null;
            }

            getBackendBaseUrl() {
                return window.location.protocol === 'http:' || window.location.protocol === 'https:' ? '' : null;
            }

            setupBackendLifecycle() {
                const backendBaseUrl = this.getBackendBaseUrl();
                if (!backendBaseUrl) return;

                const ping = () => {
                    fetch(`${backendBaseUrl}/api/ping`, { method: 'POST', keepalive: true }).catch(() => {});
                };

                ping();
                this.backendPingTimer = setInterval(ping, 2000);

                window.addEventListener('beforeunload', () => {
                    if (this.backendPingTimer) {
                        clearInterval(this.backendPingTimer);
                    }

                    const closeUrl = `${backendBaseUrl}/api/close`;
                    if (navigator.sendBeacon) {
                        navigator.sendBeacon(closeUrl, '');
                    } else {
                        fetch(closeUrl, { method: 'POST', keepalive: true }).catch(() => {});
                    }
                });
            }

            createDataSnapshot() {
                return {
                    tasks: this.tasks,
                    categories: this.categories,
                    currentTheme: this.currentTheme,
                    sidebarWidth: this.sidebarWidth,
                    currentView: this.currentView,
                    calendarView: this.calendarView,
                    currentDate: this.currentDate,
                    shoppingItems: this.shoppingItems,
                    shoppingCategories: this.shoppingCategories,
                    shoppingBudget: this.shoppingBudget,
                    recurringPlans: this.recurringPlans,
                    quantGoals: this.quantGoals,
                    goalPlans: this.goalPlans,
                    planSections: this.planSections,
                    expandedPlanSections: this.expandedPlanSections,
                    expandedGoalPlans: this.expandedGoalPlans,
                    timerRecords: this.timerRecords,
                    diaryEntries: this.diaryEntries,
                    activeTimer: this.activeTimer,
                    statsRange: this.statsRange
                };
            }

            applyDataSnapshot(data) {
                if (!data || typeof data !== 'object') return;
                if (Array.isArray(data.tasks)) this.tasks = data.tasks;
                if (Array.isArray(data.categories)) this.categories = data.categories;
                if (data.currentTheme && THEMES[data.currentTheme]) this.currentTheme = data.currentTheme;
                if (data.sidebarWidth) this.sidebarWidth = parseInt(data.sidebarWidth) || this.sidebarWidth;
                if (data.currentView) this.currentView = data.currentView;
                if (data.calendarView) this.calendarView = data.calendarView;
                if (data.currentDate) this.currentDate = new Date(data.currentDate);
                if (Array.isArray(data.shoppingItems)) this.shoppingItems = data.shoppingItems;
                if (Array.isArray(data.shoppingCategories)) this.shoppingCategories = data.shoppingCategories;
                if (data.shoppingBudget !== undefined) this.shoppingBudget = parseFloat(data.shoppingBudget) || 0;
                if (Array.isArray(data.recurringPlans)) this.recurringPlans = data.recurringPlans;
                if (Array.isArray(data.quantGoals)) this.quantGoals = data.quantGoals;
                if (Array.isArray(data.goalPlans)) this.goalPlans = data.goalPlans;
                if (Array.isArray(data.planSections)) this.planSections = data.planSections;
                if (data.expandedPlanSections && typeof data.expandedPlanSections === 'object') this.expandedPlanSections = data.expandedPlanSections;
                if (data.expandedGoalPlans && typeof data.expandedGoalPlans === 'object') this.expandedGoalPlans = data.expandedGoalPlans;
                if (Array.isArray(data.timerRecords)) this.timerRecords = data.timerRecords;
                if (Array.isArray(data.diaryEntries)) this.diaryEntries = data.diaryEntries;
                if (data.activeTimer) this.activeTimer = data.activeTimer;
                if (data.statsRange) this.statsRange = data.statsRange;
            }

            loadLocalData() {
                const savedTasks = localStorage.getItem('todo_v6');
                const savedCategories = localStorage.getItem('todo_cats_v6');
                const savedTheme = localStorage.getItem('todo_theme_v6');
                const savedShopping = localStorage.getItem('todo_shopping_v6');
                const savedShoppingCats = localStorage.getItem('todo_shopping_cats_v6');
                const savedShoppingBudget = localStorage.getItem('todo_shopping_budget_v6');
                const savedRecurringPlans = localStorage.getItem('todo_recurring_plans_v6');
                const savedQuantGoals = localStorage.getItem('todo_quant_goals_v6');
                const savedGoalPlans = localStorage.getItem('todo_goal_plans_v6');
                const savedPlanSections = localStorage.getItem('todo_plan_sections_v6');
                const savedExpandedPlanSections = localStorage.getItem('todo_expanded_plan_sections_v6');
                const savedExpandedGoalPlans = localStorage.getItem('todo_expanded_goal_plans_v6');
                const savedTimerRecords = localStorage.getItem('todo_timer_records_v6');
                const savedDiaryEntries = localStorage.getItem('todo_diary_entries_v6');
                const savedActiveTimer = localStorage.getItem('todo_active_timer_v6');
                const savedStatsRange = localStorage.getItem('todo_stats_range_v6');
                
                this.tasks = savedTasks ? JSON.parse(savedTasks) : [];
                
                if (savedTheme && THEMES[savedTheme]) {
                    this.currentTheme = savedTheme;
                }

                if (savedCategories) {
                    this.categories = JSON.parse(savedCategories);
                } else {
                    // 初始化默认分类，使用colorIndex
                    this.categories = DEFAULT_CATEGORIES.map(cat => ({
                        id: cat.id,
                        name: cat.name,
                        colorIndex: cat.colorIndex
                    }));
                }

                // 兼容旧数据：如果分类有color但没有colorIndex，迁移
                this.categories.forEach(cat => {
                    if (cat.colorIndex === undefined) {
                        // 找到在当前主题色板中最接近的颜色索引
                        const themeColors = THEMES[this.currentTheme].categoryColors;
                        let bestIndex = 0;
                        if (cat.color) {
                            let minDist = Infinity;
                            themeColors.forEach((tc, i) => {
                                const dist = this.colorDistance(cat.color, tc);
                                if (dist < minDist) {
                                    minDist = dist;
                                    bestIndex = i;
                                }
                            });
                        }
                        cat.colorIndex = bestIndex;
                    }
                });
                
                // 加载购物清单
                if (savedShopping) {
                    this.shoppingItems = JSON.parse(savedShopping);
                }
                
                // 加载购物清单分类
                if (savedShoppingCats) {
                    this.shoppingCategories = JSON.parse(savedShoppingCats);
                }
                
                // 加载购物预算
                if (savedShoppingBudget) {
                    this.shoppingBudget = parseFloat(savedShoppingBudget) || 0;
                }

                if (savedRecurringPlans) this.recurringPlans = JSON.parse(savedRecurringPlans);
                if (savedQuantGoals) this.quantGoals = JSON.parse(savedQuantGoals);
                if (savedGoalPlans) this.goalPlans = JSON.parse(savedGoalPlans);
                if (savedPlanSections) this.planSections = JSON.parse(savedPlanSections);
                if (savedExpandedPlanSections) this.expandedPlanSections = JSON.parse(savedExpandedPlanSections);
                if (savedExpandedGoalPlans) this.expandedGoalPlans = JSON.parse(savedExpandedGoalPlans);
                if (savedTimerRecords) this.timerRecords = JSON.parse(savedTimerRecords);
                if (savedDiaryEntries) this.diaryEntries = JSON.parse(savedDiaryEntries);
                if (savedActiveTimer) this.activeTimer = JSON.parse(savedActiveTimer);
                if (savedStatsRange) this.statsRange = savedStatsRange;
            }

            async loadData() {
                this.loadLocalData();
                const localTheme = localStorage.getItem('todo_theme_v6');
                const hasLocalTheme = Boolean(localTheme && THEMES[localTheme]);

                const backendUrl = this.getBackendUrl();
                if (!backendUrl) return;

                try {
                    const response = await fetch(backendUrl, { cache: 'no-store' });
                    if (!response.ok) throw new Error(`HTTP ${response.status}`);
                    const data = await response.json();

                    if (data && Object.keys(data).length > 0) {
                        this.applyDataSnapshot(data);
                        if (hasLocalTheme) {
                            this.currentTheme = localTheme;
                            this.saveData();
                        } else {
                            this.saveData(false);
                        }
                    } else if (this.tasks.length || this.shoppingItems.length || this.categories.length) {
                        this.saveData();
                    }
                } catch (error) {
                    console.warn('Local backend unavailable, using browser storage.', error);
                }
            }

            saveData(syncBackend = true) {
                localStorage.setItem('todo_v6', JSON.stringify(this.tasks));
                localStorage.setItem('todo_cats_v6', JSON.stringify(this.categories));
                localStorage.setItem('todo_theme_v6', this.currentTheme);
                localStorage.setItem('todo_shopping_v6', JSON.stringify(this.shoppingItems));
                localStorage.setItem('todo_shopping_cats_v6', JSON.stringify(this.shoppingCategories));
                localStorage.setItem('todo_shopping_budget_v6', this.shoppingBudget.toString());
                localStorage.setItem('sidebarWidth', this.sidebarWidth.toString());
                localStorage.setItem('todo_recurring_plans_v6', JSON.stringify(this.recurringPlans));
                localStorage.setItem('todo_quant_goals_v6', JSON.stringify(this.quantGoals));
                localStorage.setItem('todo_goal_plans_v6', JSON.stringify(this.goalPlans));
                localStorage.setItem('todo_plan_sections_v6', JSON.stringify(this.planSections));
                localStorage.setItem('todo_expanded_plan_sections_v6', JSON.stringify(this.expandedPlanSections));
                localStorage.setItem('todo_expanded_goal_plans_v6', JSON.stringify(this.expandedGoalPlans));
                localStorage.setItem('todo_timer_records_v6', JSON.stringify(this.timerRecords));
                localStorage.setItem('todo_diary_entries_v6', JSON.stringify(this.diaryEntries));
                localStorage.setItem('todo_active_timer_v6', JSON.stringify(this.activeTimer));
                localStorage.setItem('todo_stats_range_v6', this.statsRange);

                const backendUrl = this.getBackendUrl();
                if (syncBackend && backendUrl) {
                    fetch(backendUrl, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(this.createDataSnapshot(), null, 2)
                    }).catch(error => {
                        console.warn('Failed to save to local backend, browser storage still has the latest data.', error);
                    });
                }
            }

            // 获取分类的实际颜色（根据当前主题）
            getCategoryColor(category) {
                const theme = THEMES[this.currentTheme];
                const idx = category.colorIndex !== undefined ? category.colorIndex : 0;
                return theme.categoryColors[idx % theme.categoryColors.length];
            }

            // 获取当前主题的分类色板
            getCurrentCategoryColors() {
                return THEMES[this.currentTheme].categoryColors;
            }

            // 颜色距离计算（用于迁移旧数据）
            colorDistance(c1, c2) {
                const r1 = parseInt(c1.slice(1,3), 16), g1 = parseInt(c1.slice(3,5), 16), b1 = parseInt(c1.slice(5,7), 16);
                const r2 = parseInt(c2.slice(1,3), 16), g2 = parseInt(c2.slice(3,5), 16), b2 = parseInt(c2.slice(5,7), 16);
                return Math.sqrt((r1-r2)**2 + (g1-g2)**2 + (b1-b2)**2);
            }

            // ===== 主题系统 =====
            applyTheme(themeId, doRender = true) {
                const theme = THEMES[themeId];
                if (!theme) return;

                this.currentTheme = themeId;
                const root = document.documentElement;
                const map = {
                    '--header-gradient-1': theme.headerGradient1,
                    '--header-gradient-2': theme.headerGradient2,
                    '--accent-color': theme.accent,
                    '--accent-hover': theme.accentHover,
                    '--accent-light-bg': theme.accentLightBg,
                    '--accent-tag-bg': theme.accentTagBg,
                    '--accent-tag-text': theme.accentTagText,
                    '--accent-select-bg': theme.accentSelectBg,
                    '--accent-select-text': theme.accentSelectText,
                    '--bg-primary': theme.bgPrimary,
                    '--bg-secondary': theme.bgSecondary,
                    '--bg-tertiary': theme.bgTertiary,
                    '--bg-quaternary': theme.bgQuaternary,
                    '--text-primary': theme.textPrimary,
                    '--text-secondary': theme.textSecondary,
                    '--border-color': theme.borderColor,
                    '--shadow': theme.shadow,
                    '--shadow-lg': theme.shadowLg,
                    '--status-todo': theme.statusTodo,
                    '--status-processing': theme.statusProcessing,
                    '--status-done': theme.statusDone,
                    '--status-processing-bg': theme.statusProcessingBg,
                    '--priority-high': theme.priorityHigh,
                    '--priority-medium': theme.priorityMedium,
                    '--priority-low': theme.priorityLow,
                    '--priority-high-bg': theme.priorityHighBg,
                    '--priority-high-text': theme.priorityHighText,
                    '--priority-medium-bg': theme.priorityMediumBg,
                    '--priority-medium-text': theme.priorityMediumText,
                    '--priority-low-bg': theme.priorityLowBg,
                    '--priority-low-text': theme.priorityLowText,
                    '--btn-success-bg': theme.btnSuccessBg,
                    '--btn-success-hover': theme.btnSuccessHover,
                    '--btn-danger-bg': theme.btnDangerBg,
                    '--btn-danger-hover': theme.btnDangerHover,
                    '--btn-secondary-bg': theme.btnSecondaryBg,
                    '--btn-secondary-hover': theme.btnSecondaryHover,
                    '--modal-overlay-bg': theme.modalOverlayBg,
                    '--theme-swatch-border': theme.swatchBorder,
                    '--theme-swatch-selected-border': theme.swatchSelectedBorder,
                    '--scrollbar-track': theme.scrollbarTrack || theme.bgTertiary,
                    '--scrollbar-thumb': theme.scrollbarThumb || theme.borderColor,
                    '--scrollbar-thumb-hover': theme.scrollbarThumbHover || theme.textSecondary
                };

                Object.entries(map).forEach(([prop, value]) => {
                    root.style.setProperty(prop, value);
                });

                localStorage.setItem('todo_theme_v6', themeId);

                if (doRender) {
                    this.render();
                }
            }

            openThemeSelector() {
                const overlay = document.getElementById('themeSelectorOverlay');
                const grid = document.getElementById('themeGrid');
                
                const lightThemes = ['macaron', 'watercolor', 'cafe', 'warm', 'bright', 'forest', 'ocean', 'candyShop', 'dreamy', 'vintageLetter', 'retro'];
                const darkThemes = ['dark', 'deepDark', 'cyberpunk'];
                
                const sortedThemes = [...lightThemes, ...darkThemes].filter(id => THEMES[id]);
                
                let html = '';
                
                sortedThemes.forEach((id, index) => {
                    const theme = THEMES[id];
                    if (!theme) return;
                    
                    const isActive = id === this.currentTheme;
                    const previewColors = theme.categoryColors.slice(0, 4);
                    
                    html += `
                        <div class="theme-option ${isActive ? 'active' : ''}" onclick="app.selectTheme('${id}')">
                            <div class="theme-check">✓</div>
                            <div class="theme-preview">
                                <div class="theme-preview-gradient" style="background:linear-gradient(135deg, ${theme.headerGradient1}, ${theme.headerGradient2})"></div>
                                ${previewColors.map(c => `<div class="theme-preview-color" style="background:${c}"></div>`).join('')}
                            </div>
                            <div class="theme-name">${theme.name}</div>
                            <div class="theme-desc">${theme.desc}</div>
                        </div>
                    `;
                });
                
                grid.innerHTML = html;

                overlay.classList.add('active');
            }

            closeThemeSelector() {
                document.getElementById('themeSelectorOverlay').classList.remove('active');
            }

            exportData() {
                const data = {
                    tasks: this.tasks,
                    categories: this.categories,
                    currentTheme: this.currentTheme,
                    sidebarWidth: this.sidebarWidth,
                    currentView: this.currentView,
                    calendarView: this.calendarView,
                    currentDate: this.currentDate,
                    shoppingItems: this.shoppingItems,
                    shoppingCategories: this.shoppingCategories,
                    shoppingBudget: this.shoppingBudget,
                    recurringPlans: this.recurringPlans,
                    quantGoals: this.quantGoals,
                    goalPlans: this.goalPlans,
                    planSections: this.planSections,
                    expandedPlanSections: this.expandedPlanSections,
                    expandedGoalPlans: this.expandedGoalPlans,
                    timerRecords: this.timerRecords,
                    diaryEntries: this.diaryEntries,
                    activeTimer: this.activeTimer,
                    statsRange: this.statsRange
                };
                
                const jsonData = JSON.stringify(data, null, 2);
                const blob = new Blob([jsonData], { type: 'application/json' });
                const url = URL.createObjectURL(blob);

                const a = document.createElement('a');
                a.href = url;
                a.download = `todo-backup-${new Date().toISOString().split('T')[0]}.json`;
                a.click();

                URL.revokeObjectURL(url);
            }

            autoBackupOnLoad() {
                return;
                const lastBackupDate = localStorage.getItem('todoLastAutoBackupDate');
                const today = new Date().toDateString();

                if (lastBackupDate !== today) {
                    const date = new Date();
                    const dateStr = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
                    const timeStr = `${String(date.getHours()).padStart(2, '0')}${String(date.getMinutes()).padStart(2, '0')}${String(date.getSeconds()).padStart(2, '0')}`;

                    const data = {
                        tasks: this.tasks,
                        categories: this.categories,
                        currentTheme: this.currentTheme,
                        sidebarWidth: this.sidebarWidth,
                        currentView: this.currentView,
                        calendarView: this.calendarView,
                        currentDate: this.currentDate,
                        shoppingItems: this.shoppingItems,
                        shoppingCategories: this.shoppingCategories,
                        shoppingBudget: this.shoppingBudget,
                        recurringPlans: this.recurringPlans,
                        quantGoals: this.quantGoals,
                        goalPlans: this.goalPlans,
                        planSections: this.planSections,
                        expandedPlanSections: this.expandedPlanSections,
                        expandedGoalPlans: this.expandedGoalPlans,
                        timerRecords: this.timerRecords,
                        diaryEntries: this.diaryEntries,
                        activeTimer: this.activeTimer,
                        statsRange: this.statsRange
                    };

                    const jsonData = JSON.stringify(data, null, 2);
                    const blob = new Blob([jsonData], { type: 'application/json' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `待办事项备份_${dateStr}_${timeStr}.json`;
                    a.click();
                    URL.revokeObjectURL(url);

                    localStorage.setItem('todoLastAutoBackupDate', today);
                }
            }

            importData() {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = '.json';
                input.style.display = 'none';
                
                input.onchange = (e) => {
                    const file = e.target.files[0];
                    if (!file) return;
                    
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        try {
                            const data = JSON.parse(event.target.result);
                            
                            if (confirm('导入数据将覆盖当前所有数据，确定要继续吗？')) {
                                if (data.tasks) this.tasks = data.tasks;
                                if (data.categories) this.categories = data.categories;
                                if (data.currentTheme) this.currentTheme = data.currentTheme;
                                if (data.sidebarWidth) this.sidebarWidth = data.sidebarWidth;
                                if (data.currentView) this.currentView = data.currentView;
                                if (data.calendarView) this.calendarView = data.calendarView;
                                if (data.currentDate) this.currentDate = data.currentDate;
                                if (data.shoppingItems) this.shoppingItems = data.shoppingItems;
                                if (data.shoppingCategories) this.shoppingCategories = data.shoppingCategories;
                                if (data.shoppingBudget) this.shoppingBudget = data.shoppingBudget;
                                if (data.recurringPlans) this.recurringPlans = data.recurringPlans;
                                if (data.quantGoals) this.quantGoals = data.quantGoals;
                                if (data.goalPlans) this.goalPlans = data.goalPlans;
                                if (data.planSections) this.planSections = data.planSections;
                                if (data.expandedPlanSections) this.expandedPlanSections = data.expandedPlanSections;
                                if (data.expandedGoalPlans) this.expandedGoalPlans = data.expandedGoalPlans;
                                if (data.timerRecords) this.timerRecords = data.timerRecords;
                                if (data.diaryEntries) this.diaryEntries = data.diaryEntries;
                                if (data.activeTimer) this.activeTimer = data.activeTimer;
                                if (data.statsRange) this.statsRange = data.statsRange;
                                
                                this.saveData();
                                this.applyTheme(this.currentTheme);
                                this.render();
                                
                                alert('数据导入成功！');
                            }
                        } catch (error) {
                            console.error('导入失败:', error);
                            alert('导入失败：无效的 JSON 文件');
                        }
                        
                        document.body.removeChild(input);
                    };
                    
                    reader.readAsText(file);
                };
                
                document.body.appendChild(input);
                input.click();
            }

            selectTheme(themeId) {
                this.applyTheme(themeId);
                this.closeThemeSelector();
                this.saveData();
            }

            // 键盘快捷键
            setupKeyboardShortcuts() {
                document.addEventListener('keydown', (e) => {
                    if (e.ctrlKey && e.key === 'n') {
                        e.preventDefault();
                        this.openTaskModal();
                    }
                    if (e.key === 'Escape') {
                        this.closeTaskModal();
                        this.closePlanModal();
                        this.closeDayTasksModal();
                        this.closeCategoryModal();
                        this.closeThemeSelector();
                    }
                });
            }

            // 侧边栏拖拽调整宽度
            setupSidebarResizer() {
                const resizer = document.getElementById('sidebarResizer');
                const sidebar = document.querySelector('.sidebar');
                
                if (!resizer || !sidebar) return;
                
                sidebar.style.width = this.sidebarWidth + 'px';
                
                resizer.addEventListener('mousedown', (e) => {
                    this.isResizing = true;
                    this.resizeStartX = e.clientX;
                    this.resizeStartWidth = sidebar.offsetWidth;
                    document.addEventListener('mousemove', this.handleResizerMove.bind(this));
                    document.addEventListener('mouseup', this.handleResizerUp.bind(this));
                    document.body.style.cursor = 'col-resize';
                    e.preventDefault();
                });
            }
            
            handleResizerMove(e) {
                if (!this.isResizing) return;
                
                const sidebar = document.querySelector('.sidebar');
                const minWidth = 200;
                const maxWidth = 500;
                
                const deltaX = e.clientX - this.resizeStartX;
                let newWidth = this.resizeStartWidth + deltaX;
                
                newWidth = Math.max(minWidth, Math.min(maxWidth, newWidth));
                
                sidebar.style.width = newWidth + 'px';
                this.sidebarWidth = newWidth;
            }
            
            handleResizerUp() {
                this.isResizing = false;
                document.removeEventListener('mousemove', this.handleResizerMove.bind(this));
                document.removeEventListener('mouseup', this.handleResizerUp.bind(this));
                document.body.style.cursor = '';
                this.saveData();
            }

            // 获取筛选后的任务
            getFilteredTasks() {
                return this.tasks.filter(task => {
                    if (this.filters.search) {
                        const searchLower = this.filters.search.toLowerCase();
                        const matchTitle = task.title.toLowerCase().includes(searchLower);
                        const matchTags = task.tags && task.tags.some(tag => tag.toLowerCase().includes(searchLower));
                        if (!matchTitle && !matchTags) return false;
                    }
                    
                    if (this.filters.tags.length > 0) {
                        if (!task.tags || !this.filters.tags.every(tag => task.tags.includes(tag))) {
                            return false;
                        }
                    }
                    
                    if (this.filters.status !== 'all' && task.status !== this.filters.status) {
                        return false;
                    }
                    
                    if (this.filters.priority !== 'all' && task.priority !== this.filters.priority) {
                        return false;
                    }
                    
                    if (this.filters.category !== 'all' && task.category !== this.filters.category) {
                        return false;
                    }
                    
                    if (this.filters.timeRange !== 'all') {
                        const taskDate = new Date(task.startDate);
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        
                        if (this.filters.timeRange === 'today') {
                            const taskDay = new Date(taskDate);
                            taskDay.setHours(0, 0, 0, 0);
                            if (taskDay.getTime() !== today.getTime()) return false;
                        } else if (this.filters.timeRange === 'week') {
                            const weekStart = new Date(today);
                            weekStart.setDate(today.getDate() - today.getDay());
                            const weekEnd = new Date(weekStart);
                            weekEnd.setDate(weekStart.getDate() + 6);
                            if (taskDate < weekStart || taskDate > weekEnd) return false;
                        } else if (this.filters.timeRange === 'month') {
                            if (taskDate.getMonth() !== today.getMonth() || 
                                taskDate.getFullYear() !== today.getFullYear()) {
                                return false;
                            }
                        }
                    }
                    
                    return true;
                });
            }

            // 渲染
            render() {
                this.syncMainViewActive();
                this.renderStats();
                this.renderSidebarTasks();
                this.renderCategoryFilters();
                this.renderCategorySelect();
                
                if (this.currentView === 'calendar') {
                    this.renderCalendar();
                } else if (this.currentView === 'list') {
                    this.renderListView();
                } else if (this.currentView === 'shopping') {
                    this.renderShoppingView();
                } else if (this.currentView === 'plans') {
                    this.renderPlansView();
                } else if (this.currentView === 'stats') {
                    this.renderStatsView();
                }
                
                this.updateNavButtons();
            }

            syncMainViewActive() {
                document.querySelectorAll('.view-tab[data-view]').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.view === this.currentView);
                });
                document.getElementById('calendarView')?.classList.toggle('active', this.currentView === 'calendar');
                document.getElementById('listView')?.classList.toggle('active', this.currentView === 'list');
                document.getElementById('shoppingView')?.classList.toggle('active', this.currentView === 'shopping');
                document.getElementById('plansView')?.classList.toggle('active', this.currentView === 'plans');
                document.getElementById('statsView')?.classList.toggle('active', this.currentView === 'stats');
                const calendarToolbar = document.getElementById('calendarToolbar');
                if (calendarToolbar) calendarToolbar.style.display = this.currentView === 'calendar' ? 'flex' : 'none';
            }

            // 渲染统计
            renderStats() {
                const filtered = this.getFilteredTasks();
                const total = filtered.length;
                const pending = filtered.filter(t => t.status !== 'done').length;
                const done = filtered.filter(t => t.status === 'done').length;
                
                document.getElementById('statTotal').textContent = total;
                document.getElementById('statPending').textContent = pending;
                document.getElementById('statDone').textContent = done;
            }

            // 渲染侧边栏任务列表
            renderSidebarTasks() {
                const container = document.getElementById('sidebarTaskList');
                let filtered = this.getFilteredTasks();
                
                const statusOrder = { processing: 0, todo: 1, done: 2 };
                filtered.sort((a, b) => {
                    if (statusOrder[a.status] !== statusOrder[b.status]) {
                        return statusOrder[a.status] - statusOrder[b.status];
                    }
                    return (a.startDate || '').localeCompare(b.startDate || '');
                });
                
                filtered = filtered.slice(0, 10);
                
                if (filtered.length === 0) {
                    container.innerHTML = '<div class="empty-state"><div class="empty-state-icon">📝</div><div>暂无任务</div></div>';
                    return;
                }
                
                container.innerHTML = filtered.map(task => {
                    const category = this.categories.find(c => c.id === task.category) || this.categories[0];
                    const catColor = this.getCategoryColor(category);
                    const dateText = task.startDate + (task.endDate && task.endDate !== task.startDate ? ' ~ ' + task.endDate : '');
                    return `
                        <div class="task-item status-${task.status}" style="border-left:4px solid ${catColor}">
                            <div class="task-status-circle ${task.status}" onclick="app.toggleTaskStatus('${task.id}')"></div>
                            <div class="task-item-body" onclick="app.openTaskModal('${task.id}')">
                                <div class="task-item-title">${this.escapeHtml(task.title)}</div>
                                <div class="task-item-meta">
                                    <span>${dateText}</span>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('');
            }

            // 渲染分类筛选下拉框
            renderCategoryFilters() {
                const select = document.getElementById('categoryFilter');
                const options = this.categories.map(cat => `
                    <option value="${cat.id}">${this.escapeHtml(cat.name)}</option>
                `).join('');
                select.innerHTML = '<option value="all">分类</option>' + options;
                select.value = this.filters.category;
            }

            // 渲染分类选择器
            renderCategorySelect() {
                const optionsContainer = document.getElementById('categoryOptions');
                const selectedId = document.getElementById('taskCategory').dataset.selected || this.categories[0].id;
                
                optionsContainer.innerHTML = this.categories.map(cat => {
                    const catColor = this.getCategoryColor(cat);
                    return `
                    <div class="custom-select-option ${cat.id === selectedId ? 'selected' : ''}" 
                         data-id="${cat.id}" onclick="app.selectCategory('${cat.id}')">
                        <span class="custom-select-color" style="background:${catColor}"></span>
                        <span>${this.escapeHtml(cat.name)}</span>
                    </div>
                    `;
                }).join('');
                
                this.updateSelectedCategoryDisplay(selectedId);
            }

            toggleCategorySelector() {
                const options = document.getElementById('categoryOptions');
                options.classList.toggle('active');
                
                document.addEventListener('click', (e) => {
                    const selector = document.getElementById('taskCategory');
                    if (!selector.contains(e.target)) {
                        options.classList.remove('active');
                    }
                }, { once: true });
            }

            selectCategory(categoryId) {
                const selector = document.getElementById('taskCategory');
                selector.dataset.selected = categoryId;
                
                this.updateSelectedCategoryDisplay(categoryId);
                document.getElementById('categoryOptions').classList.remove('active');
            }

            updateSelectedCategoryDisplay(categoryId) {
                const category = this.categories.find(c => c.id === categoryId);
                if (category) {
                    const catColor = this.getCategoryColor(category);
                    document.getElementById('selectedCategoryText').textContent = category.name;
                    document.getElementById('selectedCategoryColor').style.background = catColor;
                    document.getElementById('selectedCategoryColor').style.display = 'block';
                } else {
                    document.getElementById('selectedCategoryText').textContent = '请选择分类';
                    document.getElementById('selectedCategoryColor').style.display = 'none';
                }
            }

            // 优先级配置
            priorityConfig = {
                high: { label: '高', color: 'var(--priority-high)' },
                medium: { label: '中', color: 'var(--priority-medium)' },
                low: { label: '低', color: 'var(--priority-low)' }
            };

            // 状态配置
            statusConfig = {
                todo: { label: '待办', color: 'var(--status-todo)' },
                processing: { label: '进行中', color: 'var(--status-processing)' },
                done: { label: '已完成', color: 'var(--status-done)' }
            };

            renderPrioritySelect() {
                const optionsContainer = document.getElementById('priorityOptions');
                const selector = document.getElementById('taskPriority');
                const selectedId = selector.dataset.selected || 'medium';
                
                optionsContainer.innerHTML = Object.entries(this.priorityConfig).map(([key, config]) => `
                    <div class="custom-select-option ${key === selectedId ? 'selected' : ''}" 
                         data-id="${key}" onclick="app.selectPriority('${key}')">
                        <span class="custom-select-color" style="background:${config.color}"></span>
                        <span>${config.label}</span>
                    </div>
                `).join('');
                
                this.updateSelectedPriorityDisplay(selectedId);
            }

            togglePrioritySelector() {
                const options = document.getElementById('priorityOptions');
                options.classList.toggle('active');
                
                document.addEventListener('click', (e) => {
                    const selector = document.getElementById('taskPriority');
                    if (!selector.contains(e.target)) {
                        options.classList.remove('active');
                    }
                }, { once: true });
            }

            selectPriority(priority) {
                const selector = document.getElementById('taskPriority');
                selector.dataset.selected = priority;
                
                this.updateSelectedPriorityDisplay(priority);
                document.getElementById('priorityOptions').classList.remove('active');
            }

            updateSelectedPriorityDisplay(priority) {
                const config = this.priorityConfig[priority];
                if (config) {
                    document.getElementById('selectedPriorityText').textContent = config.label;
                    document.getElementById('selectedPriorityColor').style.background = config.color;
                    document.getElementById('selectedPriorityColor').style.display = 'block';
                }
            }

            renderStatusSelect() {
                const optionsContainer = document.getElementById('statusOptions');
                const selector = document.getElementById('taskStatus');
                const selectedId = selector.dataset.selected || 'todo';
                
                optionsContainer.innerHTML = Object.entries(this.statusConfig).map(([key, config]) => `
                    <div class="custom-select-option ${key === selectedId ? 'selected' : ''}" 
                         data-id="${key}" onclick="app.selectStatusOption('${key}')">
                        <span class="custom-select-color" style="background:${config.color}"></span>
                        <span>${config.label}</span>
                    </div>
                `).join('');
                
                this.updateSelectedStatusDisplay(selectedId);
            }

            toggleStatusSelector() {
                const options = document.getElementById('statusOptions');
                options.classList.toggle('active');
                
                document.addEventListener('click', (e) => {
                    const selector = document.getElementById('taskStatus');
                    if (!selector.contains(e.target)) {
                        options.classList.remove('active');
                    }
                }, { once: true });
            }

            selectStatusOption(status) {
                const selector = document.getElementById('taskStatus');
                selector.dataset.selected = status;
                
                this.updateSelectedStatusDisplay(status);
                document.getElementById('statusOptions').classList.remove('active');
            }

            updateSelectedStatusDisplay(status) {
                const config = this.statusConfig[status];
                if (config) {
                    document.getElementById('selectedStatusText').textContent = config.label;
                    document.getElementById('selectedStatusColor').style.background = config.color;
                    document.getElementById('selectedStatusColor').style.display = 'block';
                }
            }

            // 渲染日历
            renderCalendar() {
                document.getElementById('calendarControls').style.display = 'flex';
                
                this.updateNavButtons();
                
                if (this.calendarView === 'month') {
                    this.renderMonthView();
                } else if (this.calendarView === 'week') {
                    this.renderWeekView();
                } else {
                    this.renderDayView();
                }
            }

            updateNavButtons() {
                const prevBtn = document.getElementById('navPrevBtn');
                const todayBtn = document.getElementById('navTodayBtn');
                const nextBtn = document.getElementById('navNextBtn');
                
                if (!prevBtn || !todayBtn || !nextBtn) return;
                
                switch (this.calendarView) {
                    case 'month':
                        prevBtn.textContent = '◀';
                        todayBtn.textContent = '本月';
                        nextBtn.textContent = '▶';
                        break;
                    case 'week':
                        prevBtn.textContent = '◀';
                        todayBtn.textContent = '本周';
                        nextBtn.textContent = '▶';
                        break;
                    case 'day':
                        prevBtn.textContent = '◀';
                        todayBtn.textContent = '今日';
                        nextBtn.textContent = '▶';
                        break;
                }
            }

            renderMonthView() {
                document.getElementById('monthView').classList.add('active');
                document.getElementById('weekView').classList.remove('active');
                document.getElementById('dayView').classList.remove('active');
                
                const year = this.currentDate.getFullYear();
                const month = this.currentDate.getMonth();
                
                document.getElementById('currentDateDisplay').textContent = `${year}年${month + 1}月`;
                
                const firstDay = new Date(year, month, 1);
                const startDate = new Date(firstDay);
                startDate.setDate(startDate.getDate() - firstDay.getDay());
                
                const weekDays = ['日', '一', '二', '三', '四', '五', '六'];
                let html = weekDays.map(d => `<div class="month-header">${d}</div>`).join('');
                
                const today = new Date();
                const filteredTasks = this.getFilteredTasks();
                
                for (let i = 0; i < 42; i++) {
                    const cellDate = new Date(startDate);
                    cellDate.setDate(startDate.getDate() + i);
                    
                    const isCurrentMonth = cellDate.getMonth() === month;
                    const isToday = cellDate.toDateString() === today.toDateString();
                    
                    const dayTasks = filteredTasks.filter(task => {
                        const taskStart = new Date(task.startDate);
                        const taskEnd = new Date(task.endDate || task.startDate);
                        taskStart.setHours(0, 0, 0, 0);
                        taskEnd.setHours(23, 59, 59, 999);
                        cellDate.setHours(12, 0, 0, 0);
                        return cellDate >= taskStart && cellDate <= taskEnd;
                    });
                    
                    const isWeekend = cellDate.getDay() === 0 || cellDate.getDay() === 6;
                    const dayClass = `month-day ${!isCurrentMonth ? 'other-month' : ''} ${isToday ? 'today' : ''} ${isWeekend ? 'weekend' : ''}`;
                    
                    let tasksHtml = '';
                    const displayTasks = dayTasks.slice(0, 3);
                    displayTasks.forEach(task => {
                        const category = this.categories.find(c => c.id === task.category) || this.categories[0];
                        const catColor = this.getCategoryColor(category);
                        const isDone = task.status === 'done';
                        const sourceClass = task.source === 'recurringPlan' ? 'recurring' : '';
                        const sourceLabel = task.source === 'recurringPlan' ? '↻ ' : '';
                        tasksHtml += `<div class="day-task ${isDone ? 'done' : ''} ${sourceClass}" style="background:${catColor}40;color:${this.darkenColor(catColor, 40)}">${sourceLabel}${this.escapeHtml(task.title)}</div>`;
                    });
                    if (dayTasks.length > 3) {
                        tasksHtml += `<div class="day-task more">+${dayTasks.length - 3} 更多</div>`;
                    }
                    
                    html += `
                        <div class="${dayClass}" onclick="app.selectDate('${this.formatDateKey(cellDate)}')">
                            <div class="day-number">${cellDate.getDate()}</div>
                            <div class="day-tasks">${tasksHtml}</div>
                        </div>
                    `;
                }
                
                document.getElementById('monthView').innerHTML = `<div class="month-grid">${html}</div>`;
            }

            renderWeekView() {
                document.getElementById('monthView').classList.remove('active');
                document.getElementById('weekView').classList.add('active');
                document.getElementById('dayView').classList.remove('active');
                
                const weekStart = new Date(this.currentDate);
                weekStart.setDate(weekStart.getDate() - weekStart.getDay());
                
                const weekEnd = new Date(weekStart);
                weekEnd.setDate(weekEnd.getDate() + 6);
                
                document.getElementById('currentDateDisplay').textContent = 
                    `${weekStart.getMonth() + 1}月${weekStart.getDate()}日 - ${weekEnd.getMonth() + 1}月${weekEnd.getDate()}日`;
                
                const today = new Date();
                const filteredTasks = this.getFilteredTasks();
                const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
                
                let html = '<div class="week-grid">';
                
                for (let i = 0; i < 7; i++) {
                    const dayDate = new Date(weekStart);
                    dayDate.setDate(weekStart.getDate() + i);
                    const isToday = dayDate.toDateString() === today.toDateString();
                    
                    const dayTasks = filteredTasks.filter(task => {
                        const taskStart = new Date(task.startDate);
                        const taskEnd = new Date(task.endDate || task.startDate);
                        taskStart.setHours(0, 0, 0, 0);
                        taskEnd.setHours(23, 59, 59, 999);
                        dayDate.setHours(12, 0, 0, 0);
                        return dayDate >= taskStart && dayDate <= taskEnd;
                    });
                    
                    html += `
                        <div class="week-day ${isToday ? 'today' : ''}">
                            <div class="week-day-header">
                                <div class="week-day-name">${weekDays[i]}</div>
                                <div class="week-day-number">${dayDate.getDate()}</div>
                            </div>
                            <div class="week-tasks">
                                ${dayTasks.map(task => this.renderTaskCard(task)).join('')}
                            </div>
                        </div>
                    `;
                }
                
                html += '</div>';
                document.getElementById('weekView').innerHTML = html;
            }

            renderDayView() {
                document.getElementById('monthView').classList.remove('active');
                document.getElementById('weekView').classList.remove('active');
                document.getElementById('dayView').classList.add('active');
                
                const date = this.currentDate;
                const weekDays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
                
                document.getElementById('currentDateDisplay').textContent = 
                    `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日 ${weekDays[date.getDay()]}`;
                
                const filteredTasks = this.getFilteredTasks();
                const dayTasks = filteredTasks.filter(task => {
                    const taskStart = new Date(task.startDate);
                    const taskEnd = new Date(task.endDate || task.startDate);
                    taskStart.setHours(0, 0, 0, 0);
                    taskEnd.setHours(23, 59, 59, 999);
                    const checkDate = new Date(date);
                    checkDate.setHours(12, 0, 0, 0);
                    return checkDate >= taskStart && checkDate <= taskEnd;
                });
                
                const todo = dayTasks.filter(t => t.status === 'todo');
                const processing = dayTasks.filter(t => t.status === 'processing');
                const done = dayTasks.filter(t => t.status === 'done');
                
                const html = `
                    <div class="day-view-header">
                        <div class="day-view-date">${date.getDate()}日</div>
                        <div class="day-view-stats">
                            <div class="day-stat">
                                <div class="day-stat-value" style="color:var(--status-todo)">${todo.length}</div>
                                <div class="day-stat-label">待办</div>
                            </div>
                            <div class="day-stat">
                                <div class="day-stat-value" style="color:var(--status-processing)">${processing.length}</div>
                                <div class="day-stat-label">进行中</div>
                            </div>
                            <div class="day-stat">
                                <div class="day-stat-value" style="color:var(--status-done)">${done.length}</div>
                                <div class="day-stat-label">已完成</div>
                            </div>
                        </div>
                    </div>
                    <div class="day-groups">
                        <div class="day-group">
                            <div class="day-group-header">
                                <span class="status-dot todo"></span>
                                <span class="day-group-title">待办</span>
                                <span class="day-group-count">${todo.length}</span>
                            </div>
                            <div class="kanban-tasks">${todo.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                        <div class="day-group">
                            <div class="day-group-header">
                                <span class="status-dot processing"></span>
                                <span class="day-group-title">进行中</span>
                                <span class="day-group-count">${processing.length}</span>
                            </div>
                            <div class="kanban-tasks">${processing.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                        <div class="day-group">
                            <div class="day-group-header">
                                <span class="status-dot done"></span>
                                <span class="day-group-title">已完成</span>
                                <span class="day-group-count">${done.length}</span>
                            </div>
                            <div class="kanban-tasks">${done.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                    </div>
                `;
                
                document.getElementById('dayView').innerHTML = html;
            }

            getTasksInRange() {
                const allTasks = this.getFilteredTasks();
                const date = this.currentDate;
                
                if (this.calendarView === 'month') {
                    const year = date.getFullYear();
                    const month = date.getMonth();
                    const monthStart = new Date(year, month, 1);
                    monthStart.setHours(0, 0, 0, 0);
                    const monthEnd = new Date(year, month + 1, 0);
                    monthEnd.setHours(23, 59, 59, 999);
                    
                    return allTasks.filter(task => {
                        const taskStart = new Date(task.startDate);
                        taskStart.setHours(0, 0, 0, 0);
                        const taskEnd = new Date(task.endDate || task.startDate);
                        taskEnd.setHours(23, 59, 59, 999);
                        return taskStart <= monthEnd && taskEnd >= monthStart;
                    });
                } else if (this.calendarView === 'week') {
                    const weekStart = new Date(date);
                    weekStart.setDate(date.getDate() - date.getDay());
                    weekStart.setHours(0, 0, 0, 0);
                    const weekEnd = new Date(weekStart);
                    weekEnd.setDate(weekStart.getDate() + 6);
                    weekEnd.setHours(23, 59, 59, 999);
                    
                    return allTasks.filter(task => {
                        const taskStart = new Date(task.startDate);
                        taskStart.setHours(0, 0, 0, 0);
                        const taskEnd = new Date(task.endDate || task.startDate);
                        taskEnd.setHours(23, 59, 59, 999);
                        return taskStart <= weekEnd && taskEnd >= weekStart;
                    });
                } else {
                    const dayStart = new Date(date);
                    dayStart.setHours(0, 0, 0, 0);
                    const dayEnd = new Date(date);
                    dayEnd.setHours(23, 59, 59, 999);
                    
                    return allTasks.filter(task => {
                        const taskStart = new Date(task.startDate);
                        taskStart.setHours(0, 0, 0, 0);
                        const taskEnd = new Date(task.endDate || task.startDate);
                        taskEnd.setHours(23, 59, 59, 999);
                        return taskStart <= dayEnd && taskEnd >= dayStart;
                    });
                }
            }

            renderListView() {
                const filtered = this.getTasksInRange();
                const board = document.getElementById('kanbanBoard');
                
                if (this.listGrouping === 'status') {
                    board.className = 'kanban-board by-status';
                    const todo = filtered.filter(t => t.status === 'todo');
                    const processing = filtered.filter(t => t.status === 'processing');
                    const done = filtered.filter(t => t.status === 'done');
                    
                    board.innerHTML = `
                        <div class="kanban-column">
                            <div class="kanban-column-header">
                                <div class="kanban-column-title">
                                    <span class="status-dot todo"></span>
                                    <span>待办</span>
                                </div>
                                <span class="kanban-count">${todo.length}</span>
                            </div>
                            <div class="kanban-tasks">${todo.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                        <div class="kanban-column">
                            <div class="kanban-column-header">
                                <div class="kanban-column-title">
                                    <span class="status-dot processing"></span>
                                    <span>进行中</span>
                                </div>
                                <span class="kanban-count">${processing.length}</span>
                            </div>
                            <div class="kanban-tasks">${processing.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                        <div class="kanban-column">
                            <div class="kanban-column-header">
                                <div class="kanban-column-title">
                                    <span class="status-dot done"></span>
                                    <span>已完成</span>
                                </div>
                                <span class="kanban-count">${done.length}</span>
                            </div>
                            <div class="kanban-tasks">${done.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                    `;
                } else if (this.listGrouping === 'priority') {
                    board.className = 'kanban-board by-priority';
                    const high = filtered.filter(t => t.priority === 'high');
                    const medium = filtered.filter(t => t.priority === 'medium');
                    const low = filtered.filter(t => t.priority === 'low');
                    
                    board.innerHTML = `
                        <div class="kanban-column">
                            <div class="kanban-column-header">
                                <div class="kanban-column-title">
                                    <span class="priority-badge high">高</span>
                                    <span>高优先级</span>
                                </div>
                                <span class="kanban-count">${high.length}</span>
                            </div>
                            <div class="kanban-tasks">${high.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                        <div class="kanban-column">
                            <div class="kanban-column-header">
                                <div class="kanban-column-title">
                                    <span class="priority-badge medium">中</span>
                                    <span>中优先级</span>
                                </div>
                                <span class="kanban-count">${medium.length}</span>
                            </div>
                            <div class="kanban-tasks">${medium.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                        <div class="kanban-column">
                            <div class="kanban-column-header">
                                <div class="kanban-column-title">
                                    <span class="priority-badge low">低</span>
                                    <span>低优先级</span>
                                </div>
                                <span class="kanban-count">${low.length}</span>
                            </div>
                            <div class="kanban-tasks">${low.map(t => this.renderTaskCard(t)).join('')}</div>
                        </div>
                    `;
                } else {
                    board.className = 'kanban-board by-category';
                    const categoriesWithTasks = this.categories.map(cat => ({
                        ...cat,
                        tasks: filtered.filter(t => t.category === cat.id),
                        color: this.getCategoryColor(cat)
                    })).filter(cat => cat.tasks.length > 0);
                    
                    board.innerHTML = categoriesWithTasks.map(cat => {
                        const displayedTasks = cat.tasks.slice(0, 3);
                        const hasMore = cat.tasks.length > 3;
                        return `
                            <div class="kanban-column">
                                <div class="kanban-column-header">
                                    <div class="kanban-column-title">
                                        <span class="priority-badge" style="background:${cat.color};color:white">${cat.name}</span>
                                        <span>${cat.name}</span>
                                    </div>
                                    <span class="kanban-count">${cat.tasks.length}</span>
                                </div>
                                <div class="kanban-tasks ${hasMore ? 'has-scroll' : ''}">
                                    ${displayedTasks.map(t => this.renderTaskCard(t)).join('')}
                                    ${hasMore ? `<div class="kanban-more">还有 ${cat.tasks.length - 3} 个任务...</div>` : ''}
                                </div>
                            </div>
                        `;
                    }).join('');
                }
            }

            renderTaskCard(task) {
                const category = this.categories.find(c => c.id === task.category) || this.categories[0];
                const catColor = this.getCategoryColor(category);
                const progress = this.getSubtaskProgress(task);
                
                return `
                    <div class="task-card ${task.status === 'done' ? 'done' : ''}" style="border-left-color:${catColor}">
                        <div class="task-card-header">
                            <div class="status-checkbox ${task.status}" 
                                 onclick="event.stopPropagation();app.toggleTaskStatus('${task.id}')"></div>
                            <div class="task-card-title" onclick="app.openTaskModal('${task.id}')">${this.escapeHtml(task.title)}</div>
                        </div>
                        <div class="task-card-meta">
                            ${task.tags ? task.tags.map(tag => `<span class="task-tag">${this.escapeHtml(tag)}</span>`).join('') : ''}
                            ${task.source === 'recurringPlan' ? '<span class="task-tag">↻ 重复计划</span>' : ''}
                            <span class="task-date">${task.startDate}${task.endDate && task.endDate !== task.startDate ? ' ~ ' + task.endDate : ''}</span>
                        </div>
                        ${progress.total > 0 ? `
                            <div class="task-card-subtasks-progress">
                                ${progress.completed}/${progress.total} 已完成
                                <div class="task-card-subtasks-progress-bar">
                                    <div class="task-card-subtasks-progress-bar-fill" style="width:${progress.percent}%"></div>
                                </div>
                            </div>
                        ` : ''}
                    </div>
                `;
            }

            switchMainView(view) {
                this.currentView = view;
                document.querySelectorAll('.view-tab[data-view]').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.view === view);
                });
                document.getElementById('calendarView').classList.toggle('active', view === 'calendar');
                document.getElementById('listView').classList.toggle('active', view === 'list');
                document.getElementById('shoppingView').classList.toggle('active', view === 'shopping');
                document.getElementById('plansView').classList.toggle('active', view === 'plans');
                document.getElementById('statsView').classList.toggle('active', view === 'stats');
                
                // 显示/隐藏日历右侧工具栏
                const calendarToolbar = document.getElementById('calendarToolbar');
                if (calendarToolbar) {
                    calendarToolbar.style.display = (view === 'calendar') ? 'flex' : 'none';
                }
                
                this.saveData();
                this.render();
            }

            switchCalendarView(view) {
                this.calendarView = view;
                document.querySelectorAll('.calendar-view-tab').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.view === view);
                });
                this.render();
            }

            switchListGrouping(group) {
                this.listGrouping = group;
                document.querySelectorAll('.list-grouping-tab').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.group === group);
                });
                this.renderListView();
            }

            navigatePrev() {
                if (this.calendarView === 'month') {
                    this.currentDate.setMonth(this.currentDate.getMonth() - 1);
                } else if (this.calendarView === 'week') {
                    this.currentDate.setDate(this.currentDate.getDate() - 7);
                } else {
                    this.currentDate.setDate(this.currentDate.getDate() - 1);
                }
                this.render();
            }

            navigateNext() {
                if (this.calendarView === 'month') {
                    this.currentDate.setMonth(this.currentDate.getMonth() + 1);
                } else if (this.calendarView === 'week') {
                    this.currentDate.setDate(this.currentDate.getDate() + 7);
                } else {
                    this.currentDate.setDate(this.currentDate.getDate() + 1);
                }
                this.render();
            }

            navigateToday() {
                this.currentDate = new Date();
                this.render();
            }

            formatDateKey(date) {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, '0');
                const day = String(date.getDate()).padStart(2, '0');
                return `${year}-${month}-${day}`;
            }

            formatDisplayDate(dateStr) {
                const date = new Date(`${dateStr}T00:00:00`);
                const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${weekDays[date.getDay()]}`;
            }

            getTasksForDate(dateStr, tasks = this.getFilteredTasks()) {
                const checkDate = new Date(`${dateStr}T12:00:00`);
                return tasks.filter(task => {
                    const taskStart = new Date(`${task.startDate}T00:00:00`);
                    const taskEnd = new Date(`${task.endDate || task.startDate}T23:59:59`);
                    return checkDate >= taskStart && checkDate <= taskEnd;
                });
            }

            selectDate(dateStr) {
                this.openDayTasksModal(dateStr);
            }

            openDayTasksModal(dateStr) {
                this.activeDayModalDate = dateStr;
                this.selectedDate = new Date(`${dateStr}T00:00:00`);
                this.renderDayTasksModal();
                document.getElementById('dayTasksModal').classList.add('active');
            }

            closeDayTasksModal() {
                document.getElementById('dayTasksModal').classList.remove('active');
                this.activeDayModalDate = null;
            }

            getDiaryForDate(dateStr) {
                return this.diaryEntries.find(entry => entry.date === dateStr);
            }

            renderDayDiary() {
                if (!this.activeDayModalDate) return;
                const diary = this.getDiaryForDate(this.activeDayModalDate);
                const input = document.getElementById('dayDiaryInput');
                const savedAt = document.getElementById('dayDiarySavedAt');
                if (input) input.value = diary?.content || '';
                if (savedAt) {
                    savedAt.textContent = diary?.updatedAt ? `已保存 ${new Date(diary.updatedAt).toLocaleString('zh-CN')}` : '未保存';
                }
            }

            saveDayDiary() {
                if (!this.activeDayModalDate) return;
                const input = document.getElementById('dayDiaryInput');
                const content = (input?.value || '').trim();
                const existing = this.getDiaryForDate(this.activeDayModalDate);

                if (!content) {
                    if (existing && confirm('日记内容为空，是否删除这一天的日记？')) {
                        this.diaryEntries = this.diaryEntries.filter(entry => entry.date !== this.activeDayModalDate);
                    }
                } else if (existing) {
                    existing.content = content;
                    existing.updatedAt = new Date().toISOString();
                } else {
                    this.diaryEntries.push({
                        id: `diary_${Date.now()}`,
                        date: this.activeDayModalDate,
                        content,
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    });
                }

                this.saveData();
                this.renderDayDiary();
                if (this.currentView === 'stats') {
                    this.renderStatsView();
                }
            }

            renderDayTasksModal() {
                if (!this.activeDayModalDate) return;

                const dayTasks = this.getTasksForDate(this.activeDayModalDate);
                document.getElementById('dayTasksModalTitle').textContent = this.formatDisplayDate(this.activeDayModalDate);
                this.renderDayDiary();

                const list = document.getElementById('dayTasksModalList');
                if (dayTasks.length === 0) {
                    list.innerHTML = '<div class="day-task-modal-empty">这一天还没有任务</div>';
                    return;
                }

                list.innerHTML = dayTasks.map(task => {
                    const category = this.categories.find(c => c.id === task.category) || this.categories[0];
                    const catColor = this.getCategoryColor(category);
                    const statusText = this.getStatusText(task.status);
                    const dateText = task.endDate && task.endDate !== task.startDate ? `${task.startDate} ~ ${task.endDate}` : task.startDate;
                    const tags = task.tags && task.tags.length ? task.tags.map(tag => `<span class="task-tag">${this.escapeHtml(tag)}</span>`).join('') : '';
                    return `
                        <div class="day-task-modal-item ${task.status === 'done' ? 'done' : ''}" onclick="app.openTaskModal('${task.id}')">
                            <div class="day-task-modal-color" style="background:${catColor}"></div>
                            <div>
                                <div class="day-task-modal-title">${this.escapeHtml(task.title)}</div>
                                <div class="day-task-modal-meta">
                                    <span>${this.escapeHtml(category?.name || '')}</span>
                                    <span>${statusText}</span>
                                    <span>${dateText}</span>
                                    ${tags}
                                </div>
                            </div>
                            <div class="day-task-modal-actions">
                                <button class="btn btn-danger" onclick="event.stopPropagation(); app.deleteTaskById('${task.id}')">删除</button>
                            </div>
                        </div>
                    `;
                }).join('');
            }

            deleteTaskById(taskId) {
                const task = this.tasks.find(t => t.id === taskId);
                if (!task) return;

                if (confirm(`确定要删除任务「${task.title}」吗？`)) {
                    this.tasks = this.tasks.filter(t => t.id !== taskId);
                    if (this.activeTimer?.targetType === 'task' && this.activeTimer.targetId === taskId) {
                        this.resetTimer();
                    }
                    this.saveData();
                    this.render();
                    this.renderDayTasksModal();
                }
            }

            // 筛选处理
            handleSearch() {
                this.filters.search = document.getElementById('searchInput').value;
                this.render();
            }

            handleStatusSelect(select) {
                this.filters.status = select.value;
                this.render();
            }

            handlePrioritySelect(select) {
                this.filters.priority = select.value;
                this.render();
            }

            handleCategorySelect(select) {
                this.filters.category = select.value;
                this.render();
            }

            handleTagFilterInput(e) {
                if (e.key === 'Enter' && e.target.value.trim()) {
                    const tag = e.target.value.trim();
                    if (!this.filters.tags.includes(tag)) {
                        this.filters.tags.push(tag);
                        this.renderTagFilters();
                        this.render();
                    }
                    e.target.value = '';
                }
            }

            removeFilterTag(tag) {
                this.filters.tags = this.filters.tags.filter(t => t !== tag);
                this.renderTagFilters();
                this.render();
            }

            renderTagFilters() {
                const container = document.getElementById('tagFilterContainer');
                const input = container.querySelector('input');
                
                const tagsHtml = this.filters.tags.map(tag => `
                    <span class="filter-tag">
                        ${this.escapeHtml(tag)}
                        <span class="remove" onclick="app.removeFilterTag('${tag}')">×</span>
                    </span>
                `).join('');
                
                container.innerHTML = tagsHtml;
                container.appendChild(input);
                input.focus();
            }

            setTimeRange(range) {
                this.filters.timeRange = range;
                document.querySelectorAll('.time-range-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.value === range);
                });
                this.render();
            }

            // 任务操作
            openTaskModal(taskId = null, defaultDate = null) {
                const modal = document.getElementById('taskModal');
                const today = defaultDate || new Date().toISOString().split('T')[0];
                const categorySelector = document.getElementById('taskCategory');
                const prioritySelector = document.getElementById('taskPriority');
                const statusSelector = document.getElementById('taskStatus');
                
                if (taskId) {
                    const task = this.tasks.find(t => t.id === taskId);
                    if (!task) return;
                    
                    document.getElementById('taskModalTitle').textContent = '编辑任务';
                    document.getElementById('taskId').value = task.id;
                    document.getElementById('taskTitle').value = task.title;
                    document.getElementById('taskStartDate').value = task.startDate;
                    document.getElementById('taskEndDate').value = task.endDate || task.startDate;
                    prioritySelector.dataset.selected = task.priority;
                    statusSelector.dataset.selected = task.status;
                    categorySelector.dataset.selected = task.category;
                    this.tempTags = [...(task.tags || [])];
                    this.tempSubtasks = [...(task.subtasks || [])];
                    document.getElementById('deleteTaskBtn').style.display = 'block';
                } else {
                    document.getElementById('taskModalTitle').textContent = '新建任务';
                    document.getElementById('taskId').value = '';
                    document.getElementById('taskTitle').value = '';
                    document.getElementById('taskStartDate').value = today;
                    document.getElementById('taskEndDate').value = today;
                    prioritySelector.dataset.selected = 'medium';
                    statusSelector.dataset.selected = 'todo';
                    categorySelector.dataset.selected = this.categories[0]?.id || '';
                    this.tempTags = [];
                    this.tempSubtasks = [];
                    document.getElementById('deleteTaskBtn').style.display = 'none';
                }
                
                this.renderTagsInput();
                this.renderSubtasks();
                this.renderPrioritySelect();
                this.renderStatusSelect();
                this.renderCategorySelect();
                modal.classList.add('active');
            }

            closeTaskModal() {
                document.getElementById('taskModal').classList.remove('active');
            }

            saveTask() {
                const id = document.getElementById('taskId').value;
                const title = document.getElementById('taskTitle').value.trim();
                const startDate = document.getElementById('taskStartDate').value;
                const endDate = document.getElementById('taskEndDate').value;
                const priority = document.getElementById('taskPriority').dataset.selected;
                const status = document.getElementById('taskStatus').dataset.selected;
                const category = document.getElementById('taskCategory').dataset.selected;
                
                if (!title) {
                    alert('请输入任务标题');
                    return;
                }
                
                const taskData = {
                    title,
                    startDate,
                    endDate: endDate || startDate,
                    priority,
                    category,
                    tags: this.tempTags,
                    subtasks: this.tempSubtasks,
                    status,
                    updatedAt: new Date().toISOString()
                };
                
                if (id) {
                    const index = this.tasks.findIndex(t => t.id === id);
                    if (index !== -1) {
                        this.tasks[index] = { ...this.tasks[index], ...taskData };
                    }
                } else {
                    taskData.id = Date.now().toString();
                    taskData.source = 'manual';
                    taskData.planId = null;
                    taskData.createdAt = new Date().toISOString();
                    this.tasks.push(taskData);
                }
                
                this.saveData();
                this.closeTaskModal();
                this.render();
                this.renderDayTasksModal();
            }

            deleteTask() {
                const id = document.getElementById('taskId').value;
                if (!id) return;
                
                if (confirm('确定要删除这个任务吗？')) {
                    this.tasks = this.tasks.filter(t => t.id !== id);
                    if (this.activeTimer?.targetType === 'task' && this.activeTimer.targetId === id) {
                        this.resetTimer();
                    }
                    this.saveData();
                    this.closeTaskModal();
                    this.render();
                    this.renderDayTasksModal();
                }
            }

            toggleTaskStatus(taskId) {
                const task = this.tasks.find(t => t.id === taskId);
                if (task) {
                    task.status = task.status === 'done' ? 'todo' : 'done';
                    task.updatedAt = new Date().toISOString();
                    this.saveData();
                    this.render();
                    this.renderDayTasksModal();
                }
            }

            handleTagsInput(e) {
                if (e.key === 'Enter' && e.target.value.trim()) {
                    const tag = e.target.value.trim();
                    if (!this.tempTags.includes(tag)) {
                        this.tempTags.push(tag);
                        this.renderTagsInput();
                    }
                    e.target.value = '';
                }
            }

            removeTag(tag) {
                this.tempTags = this.tempTags.filter(t => t !== tag);
                this.renderTagsInput();
            }

            renderTagsInput() {
                const container = document.getElementById('tagsContainer');
                const input = container.querySelector('input');
                
                const tagsHtml = this.tempTags.map(tag => `
                    <span class="tag-chip">
                        ${this.escapeHtml(tag)}
                        <span class="remove" onclick="app.removeTag('${tag}')">×</span>
                    </span>
                `).join('');
                
                container.innerHTML = tagsHtml;
                container.appendChild(input);
            }

            // 子任务相关函数
            renderSubtasks() {
                const container = document.getElementById('subtasksContainer');
                if (!this.tempSubtasks || this.tempSubtasks.length === 0) {
                    container.innerHTML = '';
                    return;
                }
                
                container.innerHTML = `
                    <div class="subtask-list">
                        ${this.tempSubtasks.map((subtask, index) => `
                            <div class="subtask-item ${subtask.completed ? 'completed' : ''}" data-index="${index}">
                                <div class="subtask-checkbox ${subtask.completed ? 'completed' : ''}" 
                                     onclick="app.toggleSubtask(${index})"></div>
                                <div class="subtask-text">${this.escapeHtml(subtask.title)}</div>
                                <div class="subtask-remove" onclick="app.removeSubtask(${index})">×</div>
                            </div>
                        `).join('')}
                    </div>
                `;
            }

            handleSubtaskInput(event) {
                if (event.key === 'Enter') {
                    this.addSubtask();
                }
            }

            addSubtask() {
                const input = document.getElementById('newSubtaskInput');
                const title = input.value.trim();
                if (!title) return;
                
                const newSubtask = {
                    id: Date.now().toString(),
                    title,
                    completed: false
                };
                
                this.tempSubtasks.push(newSubtask);
                this.renderSubtasks();
                input.value = '';
                input.focus();
            }

            toggleSubtask(index) {
                if (index >= 0 && index < this.tempSubtasks.length) {
                    this.tempSubtasks[index].completed = !this.tempSubtasks[index].completed;
                    this.renderSubtasks();
                }
            }

            removeSubtask(index) {
                if (index >= 0 && index < this.tempSubtasks.length) {
                    this.tempSubtasks.splice(index, 1);
                    this.renderSubtasks();
                }
            }

            // 获取子任务进度
            getSubtaskProgress(task) {
                if (!task.subtasks || task.subtasks.length === 0) return { completed: 0, total: 0, percent: 0 };
                const completed = task.subtasks.filter(s => s.completed).length;
                const total = task.subtasks.length;
                return {
                    completed,
                    total,
                    percent: total > 0 ? (completed / total) * 100 : 0
                };
            }

            // 分类管理
            openCategoryManager() {
                const modal = document.getElementById('categoryModal');
                this.renderCategoryList();
                modal.classList.add('active');
            }

            closeCategoryModal() {
                document.getElementById('categoryModal').classList.remove('active');
            }

            renderCategoryList() {
                const container = document.getElementById('categoryList');
                const colors = this.getCurrentCategoryColors();
                
                container.innerHTML = this.categories.map((cat, index) => `
                    <div class="category-item">
                        <div class="color-picker" style="display:contents">
                            ${colors.map((color, ci) => `
                                <div class="color-option ${cat.colorIndex === ci ? 'selected' : ''}" 
                                     style="background:${color}"
                                     onclick="app.selectCategoryColor(${index}, ${ci})"></div>
                            `).join('')}
                        </div>
                        <input type="text" value="${this.escapeHtml(cat.name)}" 
                               onchange="app.updateCategoryName(${index}, this.value)">
                        <button class="btn btn-danger" onclick="app.deleteCategory(${index})">删除</button>
                    </div>
                `).join('');
            }

            selectCategoryColor(index, colorIndex) {
                this.categories[index].colorIndex = colorIndex;
                this.renderCategoryList();
            }

            updateCategoryName(index, name) {
                this.categories[index].name = name;
            }

            deleteCategory(index) {
                if (this.categories.length <= 1) {
                    alert('至少保留一个分类');
                    return;
                }
                if (confirm('确定要删除这个分类吗？相关任务将移至第一个分类。')) {
                    const deletedId = this.categories[index].id;
                    this.categories.splice(index, 1);
                    this.tasks.forEach(task => {
                        if (task.category === deletedId) {
                            task.category = this.categories[0].id;
                        }
                    });
                    this.renderCategoryList();
                }
            }

            addNewCategory() {
                const colors = this.getCurrentCategoryColors();
                // 找到第一个未被使用的颜色索引
                const usedIndices = new Set(this.categories.map(c => c.colorIndex));
                let newIndex = 0;
                for (let i = 0; i < colors.length; i++) {
                    if (!usedIndices.has(i)) {
                        newIndex = i;
                        break;
                    }
                    newIndex = i;
                }
                
                const newCat = {
                    id: 'cat_' + Date.now(),
                    name: '新分类',
                    colorIndex: newIndex
                };
                this.categories.push(newCat);
                this.renderCategoryList();
            }

            saveCategories() {
                this.saveData();
                this.closeCategoryModal();
                this.render();
            }

            // 工具函数
            escapeHtml(text) {
                const div = document.createElement('div');
                div.textContent = text;
                return div.innerHTML;
            }

            getStatusText(status) {
                const map = { todo: '待办', processing: '进行中', done: '已完成' };
                return map[status] || status;
            }

            getDateRange(range = this.statsRange) {
                const now = new Date();
                const start = new Date(now);
                start.setHours(0, 0, 0, 0);

                if (range === 'week') {
                    const day = start.getDay() || 7;
                    start.setDate(start.getDate() - day + 1);
                } else {
                    start.setDate(1);
                }

                const end = new Date(start);
                if (range === 'week') {
                    end.setDate(start.getDate() + 6);
                } else {
                    end.setMonth(start.getMonth() + 1, 0);
                }
                end.setHours(23, 59, 59, 999);
                return { start, end };
            }

            getVisiblePlanRange() {
                const start = new Date(this.currentDate);
                start.setMonth(start.getMonth() - 1, 1);
                start.setHours(0, 0, 0, 0);
                const end = new Date(this.currentDate);
                end.setMonth(end.getMonth() + 2, 0);
                end.setHours(23, 59, 59, 999);
                return { start, end };
            }

            syncRecurringPlansForVisibleRange() {
                return;
            }

            syncRecurringPlanTasks(plan, rangeStart, rangeEnd) {
                return false;
            }

            openPlanModal(type = 'recurring') {
                if (!document.getElementById('planModal').classList.contains('active')) {
                    this.resetRecurringPlanForm();
                    this.resetQuantGoalForm();
                }
                this.switchPlanModalType(type);
                document.getElementById('planModalTitle').textContent = type === 'recurring' ? '新增重复目标' : '新增量化目标';
                document.getElementById('planModal').classList.add('active');
            }

            closePlanModal() {
                document.getElementById('planModal').classList.remove('active');
            }

            switchPlanModalType(type) {
                document.querySelectorAll('.plan-type-tab').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.type === type);
                });
                document.getElementById('recurringPlanForm').style.display = type === 'recurring' ? 'block' : 'none';
                document.getElementById('quantGoalForm').style.display = type === 'quantified' ? 'block' : 'none';
                document.getElementById('planModal').dataset.type = type;
            }

            saveCurrentPlanModal() {
                const type = document.getElementById('planModal').dataset.type || 'recurring';
                if (type === 'recurring') {
                    this.saveRecurringPlan();
                } else {
                    this.saveQuantGoal();
                }
            }

            resetRecurringPlanForm() {
                document.getElementById('editingRecurringPlanId').value = '';
                document.getElementById('recurringPlanTitle').value = '';
                document.querySelectorAll('#recurringWeekdays input[type="checkbox"]').forEach(input => input.checked = false);
            }

            saveRecurringPlan() {
                const id = document.getElementById('editingRecurringPlanId').value;
                const title = document.getElementById('recurringPlanTitle').value.trim();
                const weekdays = Array.from(document.querySelectorAll('#recurringWeekdays input:checked')).map(input => parseInt(input.value, 10));

                if (!title) {
                    alert('请输入重复计划名称');
                    return;
                }
                if (weekdays.length === 0) {
                    alert('请至少选择一个执行日');
                    return;
                }

                if (id) {
                    const plan = this.recurringPlans.find(item => item.id === id);
                    if (plan) {
                        plan.title = title;
                        plan.weekdays = weekdays;
                        plan.updatedAt = new Date().toISOString();
                    }
                } else {
                    const plan = {
                        id: `plan_${Date.now()}`,
                        type: 'recurring',
                        title,
                        weekdays,
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    };
                    this.recurringPlans.push(plan);
                }

                this.resetRecurringPlanForm();
                this.closePlanModal();
                this.saveData();
                this.render();
            }

            editRecurringPlan(planId) {
                const plan = this.recurringPlans.find(item => item.id === planId);
                if (!plan) return;
                this.openPlanModal('recurring');
                document.getElementById('editingRecurringPlanId').value = plan.id;
                document.getElementById('recurringPlanTitle').value = plan.title;
                document.querySelectorAll('#recurringWeekdays input[type="checkbox"]').forEach(input => {
                    input.checked = plan.weekdays.includes(parseInt(input.value, 10));
                });
                document.getElementById('planModalTitle').textContent = '编辑重复目标';
            }

            deleteRecurringPlan(planId) {
                const plan = this.recurringPlans.find(item => item.id === planId);
                if (!plan) return;
                if (!confirm(`删除重复目标「${plan.title}」？`)) return;
                this.recurringPlans = this.recurringPlans.filter(item => item.id !== planId);
                this.tasks = this.tasks.filter(task => !(task.source === 'recurringPlan' && task.planId === planId));
                if (this.activeTimer?.targetType === 'plan' && this.activeTimer.targetId === planId) {
                    this.resetTimer();
                }
                this.saveData();
                this.render();
            }

            resetQuantGoalForm() {
                document.getElementById('editingQuantGoalId').value = '';
                document.getElementById('quantGoalTitle').value = '';
                document.getElementById('quantGoalPeriod').value = 'week';
                document.getElementById('quantGoalTarget').value = '1';
            }

            saveQuantGoal() {
                const id = document.getElementById('editingQuantGoalId').value;
                const title = document.getElementById('quantGoalTitle').value.trim();
                const period = document.getElementById('quantGoalPeriod').value;
                const targetCount = Math.max(1, parseInt(document.getElementById('quantGoalTarget').value, 10) || 1);

                if (!title) {
                    alert('请输入目标名称');
                    return;
                }

                if (id) {
                    const goal = this.quantGoals.find(item => item.id === id);
                    if (goal) {
                        goal.title = title;
                        goal.period = period;
                        goal.targetCount = targetCount;
                        goal.updatedAt = new Date().toISOString();
                    }
                } else {
                    this.quantGoals.push({
                        id: `goal_${Date.now()}`,
                        type: 'quantified',
                        title,
                        period,
                        targetCount,
                        completionRecords: [],
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    });
                }

                this.resetQuantGoalForm();
                this.closePlanModal();
                this.saveData();
                this.render();
            }

            editQuantGoal(goalId) {
                const goal = this.quantGoals.find(item => item.id === goalId);
                if (!goal) return;
                this.openPlanModal('quantified');
                document.getElementById('editingQuantGoalId').value = goal.id;
                document.getElementById('quantGoalTitle').value = goal.title;
                document.getElementById('quantGoalPeriod').value = goal.period;
                document.getElementById('quantGoalTarget').value = goal.targetCount;
                document.getElementById('planModalTitle').textContent = '编辑量化目标';
            }

            deleteQuantGoal(goalId) {
                const goal = this.quantGoals.find(item => item.id === goalId);
                if (!goal) return;
                if (!confirm(`删除量化目标「${goal.title}」？`)) return;
                this.quantGoals = this.quantGoals.filter(item => item.id !== goalId);
                this.timerRecords = this.timerRecords.filter(record => !(record.targetType === 'goal' && record.targetId === goalId));
                if (this.activeTimer?.targetType === 'goal' && this.activeTimer.targetId === goalId) {
                    this.resetTimer();
                }
                this.saveData();
                this.render();
            }

            completeQuantGoal(goalId) {
                const goal = this.quantGoals.find(item => item.id === goalId);
                if (!goal) return;
                goal.completionRecords = goal.completionRecords || [];
                goal.completionRecords.push({
                    id: `record_${Date.now()}`,
                    date: this.formatDateKey(new Date()),
                    createdAt: new Date().toISOString()
                });
                goal.updatedAt = new Date().toISOString();
                this.saveData();
                this.render();
            }

            getGoalProgress(goal) {
                const range = this.getDateRange(goal.period);
                const completed = (goal.completionRecords || []).filter(record => {
                    const date = new Date(`${record.date}T12:00:00`);
                    return date >= range.start && date <= range.end;
                }).length;
                const target = goal.targetCount || 1;
                return {
                    completed,
                    target,
                    remaining: Math.max(target - completed, 0),
                    percent: Math.min(100, Math.round((completed / target) * 100))
                };
            }

            renderPlansView() {
                this.renderPlanTodoList();
            }

            renderPlanTodoList() {
                const container = document.getElementById('planTodoList');
                if (!container) return;
                const weekdayNames = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
                const items = [
                    ...this.recurringPlans.map(plan => ({ kind: 'recurring', createdAt: plan.createdAt, data: plan })),
                    ...this.quantGoals.map(goal => ({ kind: 'quantified', createdAt: goal.createdAt, data: goal }))
                ].sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

                if (items.length === 0) {
                    container.innerHTML = '<div class="empty-chart">暂无计划，点击右上角“新增”开始创建</div>';
                    return;
                }

                container.innerHTML = items.map(item => {
                    if (item.kind === 'recurring') {
                        const plan = item.data;
                        const weekdays = plan.weekdays.map(day => weekdayNames[day]).join(' / ');
                        return `
                            <div class="plan-item">
                                <div class="plan-item-header">
                                    <div>
                                        <div class="plan-item-title">↻ ${this.escapeHtml(plan.title)}</div>
                                        <div class="plan-item-meta">
                                            <span>重复目标</span>
                                            <span>${weekdays}</span>
                                        </div>
                                    </div>
                                    <div class="panel-actions">
                                        <button class="btn btn-secondary" onclick="app.editRecurringPlan('${plan.id}')">编辑</button>
                                        <button class="btn btn-danger" onclick="app.deleteRecurringPlan('${plan.id}')">删除</button>
                                    </div>
                                </div>
                            </div>
                        `;
                    }

                    const goal = item.data;
                    const progress = this.getGoalProgress(goal);
                    const periodText = goal.period === 'week' ? '周目标' : '月目标';
                    return `
                        <div class="plan-item">
                            <div class="plan-item-header">
                                <div>
                                    <div class="plan-item-title">${this.escapeHtml(goal.title)}</div>
                                    <div class="plan-item-meta">
                                        <span>量化目标</span>
                                        <span>${periodText}</span>
                                        <span>${progress.completed}/${progress.target}</span>
                                        <span>剩余 ${progress.remaining}</span>
                                    </div>
                                </div>
                                <div class="panel-actions">
                                    <button class="btn btn-success" onclick="app.completeQuantGoal('${goal.id}')">完成一次</button>
                                    <button class="btn btn-secondary" onclick="app.editQuantGoal('${goal.id}')">编辑</button>
                                    <button class="btn btn-danger" onclick="app.deleteQuantGoal('${goal.id}')">删除</button>
                                </div>
                            </div>
                            <div class="plan-progress"><div class="plan-progress-fill" style="width:${progress.percent}%"></div></div>
                        </div>
                    `;
                }).join('');
            }

            renderRecurringPlans() {
                this.renderPlanTodoList();
            }

            renderQuantGoals() {
                this.renderPlanTodoList();
            }

            getTimerTargets() {
                const taskTargets = this.tasks.map(task => ({ id: task.id, type: 'task', title: task.title }));
                const recurringTargets = this.recurringPlans.map(plan => ({ id: plan.id, type: 'plan', title: `重复目标：${plan.title}` }));
                const goalTargets = this.quantGoals.map(goal => ({ id: goal.id, type: 'goal', title: `量化目标：${goal.title}` }));
                return [...taskTargets, ...recurringTargets, ...goalTargets];
            }

            normalizeGoalPlans() {
                if (!Array.isArray(this.goalPlans)) this.goalPlans = [];
                this.ensurePlanSections();
                this.goalPlans.forEach(plan => {
                    if (!plan.section) plan.section = 'study';
                    if (!this.planSections.some(section => section.id === plan.section)) {
                        this.planSections.push({
                            id: plan.section,
                            name: plan.section,
                            createdAt: plan.createdAt || new Date().toISOString()
                        });
                    }
                    if (!Array.isArray(plan.subgoals)) plan.subgoals = [];
                    if (!Array.isArray(plan.completionRecords)) plan.completionRecords = [];
                    if (!Array.isArray(plan.weekdays)) plan.weekdays = [];
                    if (!plan.scheduleMode) plan.scheduleMode = 'count';
                    plan.weeklyTarget = Math.max(1, parseInt(plan.weeklyTarget, 10) || 1);
                    plan.subgoals.forEach(subgoal => {
                        if (!Array.isArray(subgoal.completionRecords)) subgoal.completionRecords = [];
                        if (!Array.isArray(subgoal.steps)) subgoal.steps = [];
                        if (!Array.isArray(subgoal.weekdays)) subgoal.weekdays = [];
                        if (!subgoal.scheduleMode) subgoal.scheduleMode = 'count';
                        subgoal.weeklyTarget = Math.max(1, parseInt(subgoal.weeklyTarget, 10) || 1);
                        subgoal.progress = Math.max(0, Math.min(100, parseInt(subgoal.progress, 10) || 0));
                        subgoal.completed = Boolean(subgoal.completed);
                        subgoal.steps.forEach(step => {
                            step.done = Boolean(step.done);
                        });
                    });
                });
            }

            getGoalPlanSectionLabel(section) {
                this.ensurePlanSections();
                const found = this.planSections.find(item => item.id === section);
                return found ? found.name : section;
            }

            ensurePlanSections() {
                if (!Array.isArray(this.planSections)) this.planSections = [];
                if (!this.expandedPlanSections || typeof this.expandedPlanSections !== 'object') this.expandedPlanSections = {};

                [
                    { id: 'study', name: '学习' },
                    { id: 'sport', name: '运动' }
                ].forEach(defaultSection => {
                    const existing = this.planSections.find(item => item.id === defaultSection.id);
                    if (existing) {
                        if (!existing.name || existing.name === existing.id) existing.name = defaultSection.name;
                    } else {
                        this.planSections.push({
                            ...defaultSection,
                            createdAt: new Date().toISOString()
                        });
                    }
                });

                this.planSections.forEach(section => {
                    if (!section.id) section.id = `section_${Date.now()}_${Math.random().toString(16).slice(2)}`;
                    if (!section.name) section.name = section.id;
                    if (this.expandedPlanSections[section.id] === undefined) {
                        this.expandedPlanSections[section.id] = false;
                    }
                });
            }

            getFirstPlanSectionId() {
                this.ensurePlanSections();
                return this.planSections[0]?.id || 'study';
            }

            openPlanModal(section = null) {
                this.resetGoalPlanForm();
                this.populatePlanSectionSelect();
                this.switchPlanSection(section || this.getFirstPlanSectionId());
                document.getElementById('planModalTitle').innerHTML = '&#26032;&#22686;&#22823;&#30446;&#26631;';
                document.getElementById('planModal').classList.add('active');
            }

            closePlanModal() {
                document.getElementById('planModal').classList.remove('active');
            }

            switchPlanSection(section) {
                this.ensurePlanSections();
                const normalized = this.planSections.some(item => item.id === section) ? section : this.getFirstPlanSectionId();
                document.getElementById('goalPlanSection').value = normalized;
                const select = document.getElementById('goalPlanSectionSelect');
                if (select) select.value = normalized;
                document.querySelectorAll('#goalPlanForm .plan-type-tab').forEach(tab => {
                    tab.classList.toggle('active', tab.dataset.section === normalized);
                });
            }

            populatePlanSectionSelect() {
                this.ensurePlanSections();
                const select = document.getElementById('goalPlanSectionSelect');
                if (!select) return;
                select.innerHTML = this.planSections
                    .map(section => `<option value="${section.id}">${this.escapeHtml(section.name)}</option>`)
                    .join('');
            }

            openPlanSectionModal() {
                document.getElementById('planSectionName').value = '';
                document.getElementById('planSectionModal').classList.add('active');
                setTimeout(() => document.getElementById('planSectionName')?.focus(), 0);
            }

            closePlanSectionModal() {
                document.getElementById('planSectionModal').classList.remove('active');
            }

            savePlanSection() {
                const input = document.getElementById('planSectionName');
                const name = input.value.trim();
                if (!name) {
                    input.focus();
                    return;
                }
                this.ensurePlanSections();
                const idBase = name.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/^-|-$/g, '') || 'section';
                let id = idBase;
                let index = 2;
                while (this.planSections.some(section => section.id === id)) {
                    id = `${idBase}-${index++}`;
                }
                this.planSections.push({
                    id,
                    name,
                    createdAt: new Date().toISOString()
                });
                Object.keys(this.expandedPlanSections).forEach(sectionId => {
                    this.expandedPlanSections[sectionId] = false;
                });
                this.expandedPlanSections[id] = true;
                this.closePlanSectionModal();
                this.saveData();
                this.renderPlansView();
            }

            togglePlanSection(sectionId) {
                this.ensurePlanSections();
                const shouldExpand = !this.expandedPlanSections[sectionId];
                Object.keys(this.expandedPlanSections).forEach(id => {
                    this.expandedPlanSections[id] = false;
                });
                this.expandedPlanSections[sectionId] = shouldExpand;
                this.saveData();
                this.renderPlansView();
            }

            toggleGoalPlan(planId) {
                if (!this.expandedGoalPlans || typeof this.expandedGoalPlans !== 'object') this.expandedGoalPlans = {};
                this.expandedGoalPlans[planId] = !this.expandedGoalPlans[planId];
                this.saveData();
                this.renderPlansView();
            }

            saveCurrentPlanModal() {
                this.saveGoalPlan();
            }

            resetGoalPlanForm() {
                const editingId = document.getElementById('editingGoalPlanId');
                const title = document.getElementById('goalPlanTitle');
                const firstSubgoal = document.getElementById('goalPlanFirstSubgoal');
                if (editingId) editingId.value = '';
                if (title) title.value = '';
                document.getElementById('goalPlanScheduleMode').value = 'count';
                document.getElementById('goalPlanWeeklyTarget').value = '1';
                document.querySelectorAll('#goalPlanWeekdaysGroup input[type="checkbox"]').forEach(input => {
                    input.checked = false;
                });
                this.switchGoalPlanScheduleMode('count');
                if (firstSubgoal) {
                    firstSubgoal.value = '';
                    firstSubgoal.closest('.form-group').style.display = 'none';
                }
            }

            switchGoalPlanScheduleMode(mode) {
                const normalized = mode === 'weekdays' ? 'weekdays' : 'count';
                document.getElementById('goalPlanWeeklyTargetGroup').style.display = normalized === 'count' ? 'block' : 'none';
                document.getElementById('goalPlanWeekdaysGroup').style.display = normalized === 'weekdays' ? 'block' : 'none';
            }

            saveGoalPlan() {
                const id = document.getElementById('editingGoalPlanId').value;
                const selectedSection = document.getElementById('goalPlanSection').value;
                const section = this.planSections.some(item => item.id === selectedSection) ? selectedSection : this.getFirstPlanSectionId();
                const title = document.getElementById('goalPlanTitle').value.trim();
                const scheduleMode = document.getElementById('goalPlanScheduleMode').value === 'weekdays' ? 'weekdays' : 'count';
                const weeklyTarget = Math.max(1, parseInt(document.getElementById('goalPlanWeeklyTarget').value, 10) || 1);
                const weekdays = scheduleMode === 'weekdays'
                    ? Array.from(document.querySelectorAll('#goalPlanWeekdaysGroup input:checked'))
                        .map(input => parseInt(input.value, 10))
                        .sort((a, b) => a - b)
                    : [];

                if (!title) {
                    alert('Please enter a goal title.');
                    return;
                }
                if (scheduleMode === 'weekdays' && weekdays.length === 0) {
                    document.querySelector('#goalPlanWeekdaysGroup input[type="checkbox"]')?.focus();
                    return;
                }

                this.normalizeGoalPlans();
                if (id) {
                    const plan = this.goalPlans.find(item => item.id === id);
                    if (plan) {
                        plan.section = section;
                        plan.title = title;
                        plan.scheduleMode = scheduleMode;
                        plan.weeklyTarget = weeklyTarget;
                        plan.weekdays = weekdays;
                        plan.updatedAt = new Date().toISOString();
                    }
                } else {
                    const now = Date.now();
                    this.goalPlans.push({
                        id: `goalplan_${now}`,
                        section,
                        title,
                        scheduleMode,
                        weeklyTarget,
                        weekdays,
                        completionRecords: [],
                        subgoals: [],
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    });
                    this.expandedGoalPlans[`goalplan_${now}`] = true;
                }
                this.expandedPlanSections[section] = true;

                this.closePlanModal();
                this.saveData();
                this.render();
            }

            editGoalPlan(planId) {
                this.normalizeGoalPlans();
                const plan = this.goalPlans.find(item => item.id === planId);
                if (!plan) return;
                this.resetGoalPlanForm();
                this.populatePlanSectionSelect();
                this.switchPlanSection(plan.section);
                document.getElementById('editingGoalPlanId').value = plan.id;
                document.getElementById('goalPlanTitle').value = plan.title;
                document.getElementById('goalPlanScheduleMode').value = plan.scheduleMode === 'weekdays' ? 'weekdays' : 'count';
                document.getElementById('goalPlanWeeklyTarget').value = plan.weeklyTarget || 1;
                document.querySelectorAll('#goalPlanWeekdaysGroup input[type="checkbox"]').forEach(input => {
                    input.checked = (plan.weekdays || []).includes(parseInt(input.value, 10));
                });
                this.switchGoalPlanScheduleMode(plan.scheduleMode);
                const firstSubgoal = document.getElementById('goalPlanFirstSubgoal');
                firstSubgoal.value = '';
                firstSubgoal.closest('.form-group').style.display = 'none';
                document.getElementById('planModalTitle').innerHTML = '&#32534;&#36753;&#22823;&#30446;&#26631;';
                document.getElementById('planModal').classList.add('active');
            }

            deleteGoalPlan(planId) {
                this.normalizeGoalPlans();
                const plan = this.goalPlans.find(item => item.id === planId);
                if (!plan) return;
                if (!confirm(`Delete goal "${plan.title}"?`)) return;
                const subgoalIds = new Set((plan.subgoals || []).map(item => item.id));
                this.goalPlans = this.goalPlans.filter(item => item.id !== planId);
                this.timerRecords = this.timerRecords.filter(record => {
                    if (record.targetType === 'goalPlan' && record.targetId === planId) return false;
                    if (record.targetType === 'subgoal' && subgoalIds.has(record.targetId)) return false;
                    return true;
                });
                if (this.activeTimer?.targetType === 'goalPlan' && this.activeTimer.targetId === planId) this.resetTimer();
                if (this.activeTimer?.targetType === 'subgoal' && subgoalIds.has(this.activeTimer.targetId)) this.resetTimer();
                this.saveData();
                this.render();
            }

            addSubgoal(planId) {
                this.openTaskPlanModal(planId);
            }

            openTaskPlanModal(planId) {
                this.normalizeGoalPlans();
                const plan = this.goalPlans.find(item => item.id === planId);
                if (!plan) return;
                document.getElementById('taskPlanModalTitle').innerHTML = '&#26032;&#22686;&#20219;&#21153;';
                document.getElementById('taskPlanGoalId').value = planId;
                document.getElementById('taskPlanSubgoalId').value = '';
                document.getElementById('taskPlanTitle').value = '';
                document.getElementById('taskPlanScheduleMode').value = 'count';
                document.getElementById('taskPlanWeeklyTarget').value = '1';
                document.querySelectorAll('#taskPlanWeekdaysGroup input[type="checkbox"]').forEach(input => {
                    input.checked = false;
                });
                this.switchTaskPlanScheduleMode('count');
                document.getElementById('taskPlanModal').classList.add('active');
            }

            closeTaskPlanModal() {
                document.getElementById('taskPlanModal').classList.remove('active');
            }

            switchTaskPlanScheduleMode(mode) {
                const normalized = mode === 'weekdays' ? 'weekdays' : 'count';
                document.getElementById('taskPlanWeeklyTargetGroup').style.display = normalized === 'count' ? 'block' : 'none';
                document.getElementById('taskPlanWeekdaysGroup').style.display = normalized === 'weekdays' ? 'block' : 'none';
            }

            saveTaskPlan() {
                const planId = document.getElementById('taskPlanGoalId').value;
                const subgoalId = document.getElementById('taskPlanSubgoalId').value;
                const title = document.getElementById('taskPlanTitle').value.trim();
                const plan = this.goalPlans.find(item => item.id === planId);
                if (!plan) return;
                if (!title) {
                    document.getElementById('taskPlanTitle').focus();
                    return;
                }

                if (subgoalId) {
                    const subgoal = plan.subgoals.find(item => item.id === subgoalId);
                    if (!subgoal) return;
                    subgoal.title = title.trim();
                    subgoal.updatedAt = new Date().toISOString();
                } else {
                    const now = Date.now();
                    plan.subgoals.push({
                        id: `subgoal_${now}`,
                        title: title.trim(),
                        progress: 0,
                        completed: false,
                        steps: [],
                        completionRecords: [],
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString()
                    });
                }
                plan.updatedAt = new Date().toISOString();
                this.closeTaskPlanModal();
                this.saveData();
                this.render();
            }

            editSubgoal(planId, subgoalId) {
                this.normalizeGoalPlans();
                const plan = this.goalPlans.find(item => item.id === planId);
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!plan || !subgoal) return;
                document.getElementById('taskPlanModalTitle').innerHTML = '&#32534;&#36753;&#20219;&#21153;';
                document.getElementById('taskPlanGoalId').value = plan.id;
                document.getElementById('taskPlanSubgoalId').value = subgoal.id;
                document.getElementById('taskPlanTitle').value = subgoal.title;
                document.getElementById('taskPlanScheduleMode').value = subgoal.scheduleMode === 'weekdays' ? 'weekdays' : 'count';
                document.getElementById('taskPlanWeeklyTarget').value = subgoal.weeklyTarget || 1;
                document.querySelectorAll('#taskPlanWeekdaysGroup input[type="checkbox"]').forEach(input => {
                    input.checked = (subgoal.weekdays || []).includes(parseInt(input.value, 10));
                });
                this.switchTaskPlanScheduleMode(subgoal.scheduleMode);
                document.getElementById('taskPlanModal').classList.add('active');
            }

            deleteSubgoal(planId, subgoalId) {
                this.normalizeGoalPlans();
                const plan = this.goalPlans.find(item => item.id === planId);
                if (!plan) return;
                const subgoal = plan.subgoals.find(item => item.id === subgoalId);
                if (!subgoal) return;
                this.openConfirmActionModal(
                    '\u5220\u9664\u4efb\u52a1',
                    `\u786e\u5b9a\u8981\u5220\u9664\u4efb\u52a1\u300c${this.escapeHtml(subgoal.title)}\u300d\u5417\uff1f`,
                    () => this.deleteSubgoalNow(planId, subgoalId)
                );
            }

            deleteSubgoalNow(planId, subgoalId) {
                this.normalizeGoalPlans();
                const plan = this.goalPlans.find(item => item.id === planId);
                if (!plan) return;
                plan.subgoals = plan.subgoals.filter(item => item.id !== subgoalId);
                this.timerRecords = this.timerRecords.filter(record => !(record.targetType === 'subgoal' && record.targetId === subgoalId));
                if (this.activeTimer?.targetType === 'subgoal' && this.activeTimer.targetId === subgoalId) this.resetTimer();
                plan.updatedAt = new Date().toISOString();
                this.saveData();
                this.render();
            }

            findSubgoal(planId, subgoalId) {
                this.normalizeGoalPlans();
                const plan = this.goalPlans.find(item => item.id === planId);
                return plan ? plan.subgoals.find(item => item.id === subgoalId) : null;
            }

            touchGoalPlan(planId) {
                const plan = this.goalPlans.find(item => item.id === planId);
                if (plan) plan.updatedAt = new Date().toISOString();
            }

            completeGoalPlanOnce(planId) {
                this.normalizeGoalPlans();
                const plan = this.goalPlans.find(item => item.id === planId);
                if (!plan) return;
                plan.completionRecords = plan.completionRecords || [];
                plan.completionRecords.push({
                    id: `record_${Date.now()}`,
                    date: this.formatDateKey(new Date()),
                    createdAt: new Date().toISOString()
                });
                plan.updatedAt = new Date().toISOString();
                this.saveData();
                this.render();
            }

            getGoalPlanWeekCount(plan) {
                const range = this.getDateRange('week');
                return (plan.completionRecords || []).filter(record => {
                    const date = new Date(`${record.date}T12:00:00`);
                    return date >= range.start && date <= range.end;
                }).length;
            }

            getGoalPlanWeekTarget(plan) {
                return plan.scheduleMode === 'weekdays' ? Math.max((plan.weekdays || []).length, 1) : (plan.weeklyTarget || 1);
            }

            getGoalPlanScheduleText(plan) {
                const weekdayNames = ['\u65e5', '\u4e00', '\u4e8c', '\u4e09', '\u56db', '\u4e94', '\u516d'];
                if (plan.scheduleMode === 'weekdays') {
                    const days = (plan.weekdays || []).map(day => weekdayNames[day]).join(' / ');
                    return days ? `\u6bcf\u5468 ${days}` : '\u672a\u8bbe\u7f6e\u5468\u51e0';
                }
                return `\u6bcf\u5468 ${plan.weeklyTarget || 1} \u6b21`;
            }

            updateSubgoalProgress(planId, subgoalId, value) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                const progress = Math.max(0, Math.min(100, parseInt(value, 10) || 0));
                subgoal.progress = progress;
                subgoal.completed = progress >= 100;
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.saveData();
                this.renderPlansView();
            }

            toggleSubgoalDone(planId, subgoalId, checked) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                subgoal.completed = Boolean(checked);
                if (subgoal.completed) subgoal.progress = 100;
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.saveData();
                this.renderPlansView();
            }

            completeSubgoalOnce(planId, subgoalId) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                subgoal.completionRecords = subgoal.completionRecords || [];
                subgoal.completionRecords.push({
                    id: `record_${Date.now()}`,
                    date: this.formatDateKey(new Date()),
                    createdAt: new Date().toISOString()
                });
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.saveData();
                this.render();
            }

            getSubgoalWeekCount(subgoal) {
                const range = this.getDateRange('week');
                return (subgoal.completionRecords || []).filter(record => {
                    const date = new Date(`${record.date}T12:00:00`);
                    return date >= range.start && date <= range.end;
                }).length;
            }

            getSubgoalScheduleText(subgoal) {
                const weekdayNames = ['日', '一', '二', '三', '四', '五', '六'];
                if (subgoal.scheduleMode === 'weekdays') {
                    const days = (subgoal.weekdays || []).map(day => weekdayNames[day]).join(' / ');
                    return days ? `每周 ${days}` : '未设置周几';
                }
                return `每周 ${subgoal.weeklyTarget || 1} 次`;
            }

            updateSubgoalScheduleMode(planId, subgoalId, mode) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                subgoal.scheduleMode = mode === 'weekdays' ? 'weekdays' : 'count';
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.saveData();
                this.renderPlansView();
            }

            updateSubgoalWeeklyTarget(planId, subgoalId, value) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                subgoal.weeklyTarget = Math.max(1, parseInt(value, 10) || 1);
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.saveData();
                this.renderPlansView();
            }

            toggleSubgoalWeekday(planId, subgoalId, day, checked) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                subgoal.weekdays = subgoal.weekdays || [];
                const weekday = parseInt(day, 10);
                if (checked && !subgoal.weekdays.includes(weekday)) {
                    subgoal.weekdays.push(weekday);
                }
                if (!checked) {
                    subgoal.weekdays = subgoal.weekdays.filter(item => item !== weekday);
                }
                subgoal.weekdays.sort((a, b) => a - b);
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.saveData();
                this.renderPlansView();
            }

            addTaskStep(planId, subgoalId) {
                this.openTaskStepModal(planId, subgoalId);
            }

            openTaskStepModal(planId, subgoalId) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                document.getElementById('taskStepGoalId').value = planId;
                document.getElementById('taskStepSubgoalId').value = subgoalId;
                document.getElementById('taskStepTitle').value = '';
                document.getElementById('taskStepModal').classList.add('active');
                setTimeout(() => document.getElementById('taskStepTitle')?.focus(), 0);
            }

            closeTaskStepModal() {
                document.getElementById('taskStepModal').classList.remove('active');
            }

            openConfirmActionModal(title, message, action) {
                this.pendingConfirmAction = action;
                document.getElementById('confirmActionTitle').textContent = title;
                document.getElementById('confirmActionMessage').innerHTML = message;
                document.getElementById('confirmActionModal').classList.add('active');
            }

            closeConfirmActionModal() {
                this.pendingConfirmAction = null;
                document.getElementById('confirmActionModal').classList.remove('active');
            }

            runConfirmAction() {
                const action = this.pendingConfirmAction;
                this.closeConfirmActionModal();
                if (typeof action === 'function') action();
            }

            saveTaskStep() {
                const planId = document.getElementById('taskStepGoalId').value;
                const subgoalId = document.getElementById('taskStepSubgoalId').value;
                const title = document.getElementById('taskStepTitle').value.trim();
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                if (!title) {
                    document.getElementById('taskStepTitle').focus();
                    return;
                }
                subgoal.steps = subgoal.steps || [];
                subgoal.steps.push({
                    id: `step_${Date.now()}`,
                    title: title.trim(),
                    done: false,
                    createdAt: new Date().toISOString(),
                    completedAt: null
                });
                this.refreshSubgoalProgressFromSteps(subgoal);
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.closeTaskStepModal();
                this.saveData();
                this.renderPlansView();
            }

            completeTaskStep(planId, subgoalId, stepId) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                const step = (subgoal.steps || []).find(item => item.id === stepId);
                if (!step) return;
                step.done = true;
                step.completedAt = new Date().toISOString();
                this.refreshSubgoalProgressFromSteps(subgoal);
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.saveData();
                this.renderPlansView();
            }

            deleteTaskStep(planId, subgoalId, stepId) {
                const subgoal = this.findSubgoal(planId, subgoalId);
                if (!subgoal) return;
                subgoal.steps = (subgoal.steps || []).filter(item => item.id !== stepId);
                this.refreshSubgoalProgressFromSteps(subgoal);
                subgoal.updatedAt = new Date().toISOString();
                this.touchGoalPlan(planId);
                this.saveData();
                this.renderPlansView();
            }

            refreshSubgoalProgressFromSteps(subgoal) {
                const steps = subgoal.steps || [];
                if (!steps.length) return;
                const doneCount = steps.filter(step => step.done).length;
                subgoal.progress = Math.round((doneCount / steps.length) * 100);
                subgoal.completed = subgoal.progress >= 100;
            }

            getGoalPlanStats(plan) {
                const subgoals = plan.subgoals || [];
                const progress = subgoals.length
                    ? Math.round(subgoals.reduce((sum, item) => sum + (parseInt(item.progress, 10) || 0), 0) / subgoals.length)
                    : 0;
                const doneCount = subgoals.filter(item => item.completed || item.progress >= 100).length;
                const completionCount = (plan.completionRecords || []).length;
                return { progress, doneCount, total: subgoals.length, completionCount };
            }

            renderPlansView() {
                this.renderGoalPlans();
            }

            renderPlanTodoList() {
                this.renderGoalPlans();
            }

            renderGoalPlans() {
                this.normalizeGoalPlans();
                const container = document.getElementById('planSectionsContainer');
                if (!container) return;

                container.innerHTML = this.planSections.map(section => {
                    const plans = this.goalPlans.filter(plan => plan.section === section.id);
                    const expanded = Boolean(this.expandedPlanSections[section.id]);
                    return `
                        <section class="tool-panel">
                            <button class="plan-section-toggle" onclick="app.togglePlanSection('${section.id}')">
                                <div>
                                    <h3>${this.escapeHtml(section.name)}</h3>
                                    <div class="plan-section-count">${plans.length} 个目标</div>
                                </div>
                                <span class="plan-section-chevron">${expanded ? '−' : '+'}</span>
                            </button>
                            <div class="plan-section-body ${expanded ? 'expanded' : ''}">
                                <div class="plan-list" id="planSectionList_${section.id}"></div>
                            </div>
                        </section>
                    `;
                }).join('');

                this.planSections.forEach(section => {
                    if (this.expandedPlanSections[section.id]) {
                        this.renderGoalPlanSection(section.id, document.getElementById(`planSectionList_${section.id}`));
                    }
                });
            }

            renderGoalPlanSection(section, container) {
                if (!container) return;
                const plans = this.goalPlans
                    .filter(plan => plan.section === section)
                    .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));

                if (plans.length === 0) {
                    container.innerHTML = `<div class="empty-chart">暂无${this.getGoalPlanSectionLabel(section)}目标，点击新增开始创建</div>`;
                    return;
                }

                container.innerHTML = plans.map(plan => {
                    const stats = this.getGoalPlanStats(plan);
                    const planWeekCount = this.getGoalPlanWeekCount(plan);
                    const planWeekTarget = this.getGoalPlanWeekTarget(plan);
                    const planExpanded = Boolean(this.expandedGoalPlans?.[plan.id]);
                    const subgoals = (plan.subgoals || []).map(subgoal => {
                        const progress = Math.max(0, Math.min(100, parseInt(subgoal.progress, 10) || 0));
                        const completions = (subgoal.completionRecords || []).length;
                        const weekCount = this.getSubgoalWeekCount(subgoal);
                        const weeklyTarget = subgoal.weeklyTarget || 1;
                        const weekTarget = subgoal.scheduleMode === 'weekdays' ? Math.max((subgoal.weekdays || []).length, 1) : weeklyTarget;
                        const weekPercent = Math.min(100, Math.round((weekCount / weekTarget) * 100));
                        const weekdayControls = [1, 2, 3, 4, 5, 6, 0].map(day => {
                            const names = { 1: '\u4e00', 2: '\u4e8c', 3: '\u4e09', 4: '\u56db', 5: '\u4e94', 6: '\u516d', 0: '\u65e5' };
                            const checked = (subgoal.weekdays || []).includes(day) ? 'checked' : '';
                            return `<label class="task-weekday"><input type="checkbox" ${checked} onchange="app.toggleSubgoalWeekday('${plan.id}', '${subgoal.id}', ${day}, this.checked)">\u5468${names[day]}</label>`;
                        }).join('');
                        const stepItems = (subgoal.steps || []).map(step => `
                            <div class="task-step-item ${step.done ? 'done' : ''}">
                                <span class="task-step-title">${this.escapeHtml(step.title)}</span>
                                <button class="btn btn-success" ${step.done ? 'disabled' : ''} onclick="app.completeTaskStep('${plan.id}', '${subgoal.id}', '${step.id}')">确定</button>
                                <button class="btn btn-danger" onclick="app.deleteTaskStep('${plan.id}', '${subgoal.id}', '${step.id}')">删除</button>
                            </div>
                        `).join('');
                        return `
                            <div class="subgoal-item">
                                <div class="subgoal-main">
                                    <div>
                                        <div class="subgoal-title">${this.escapeHtml(subgoal.title)}</div>
                                        <div class="plan-item-meta"><span>完成次数 ${completions}</span><span>进度 ${progress}%</span></div>
                                    </div>
                                    <input class="form-input subgoal-progress-input" type="number" min="0" max="100" value="${progress}" onchange="app.updateSubgoalProgress('${plan.id}', '${subgoal.id}', this.value)">
                                    <label class="subgoal-done"><input type="checkbox" ${subgoal.completed ? 'checked' : ''} onchange="app.toggleSubgoalDone('${plan.id}', '${subgoal.id}', this.checked)"> 完成</label>
                                    <div class="subgoal-actions">
                                        <button class="btn btn-success" onclick="app.completeSubgoalOnce('${plan.id}', '${subgoal.id}')">完成一次</button>
                                        <button class="btn btn-secondary" onclick="app.addTaskStep('${plan.id}', '${subgoal.id}')">添加步骤</button>
                                        <button class="btn btn-secondary" onclick="app.editSubgoal('${plan.id}', '${subgoal.id}')">编辑</button>
                                        <button class="btn btn-danger" onclick="app.deleteSubgoal('${plan.id}', '${subgoal.id}')">删除</button>
                                    </div>
                                </div>
                                <div class="task-schedule-row">
                                    <select class="form-input" onchange="app.updateSubgoalScheduleMode('${plan.id}', '${subgoal.id}', this.value)">
                                        <option value="count" ${subgoal.scheduleMode === 'count' ? 'selected' : ''}>每周次数</option>
                                        <option value="weekdays" ${subgoal.scheduleMode === 'weekdays' ? 'selected' : ''}>指定周几</option>
                                    </select>
                                    ${subgoal.scheduleMode === 'weekdays'
                                        ? `<div class="task-weekdays">${weekdayControls}</div>`
                                        : `<input class="form-input" type="number" min="1" value="${weeklyTarget}" onchange="app.updateSubgoalWeeklyTarget('${plan.id}', '${subgoal.id}', this.value)">`
                                    }
                                </div>
                                <div class="plan-item-meta">
                                    <span>本周完成 ${weekCount}/${weekTarget}</span>
                                    <span>累计完成 ${completions}</span>
                                    <span>${this.getSubgoalScheduleText(subgoal)}</span>
                                </div>
                                <div class="plan-progress"><div class="plan-progress-fill" style="width:${weekPercent}%"></div></div>
                                <div class="task-step-list">${stepItems || '<div class="empty-chart">暂无步骤，点击“添加步骤”记录进度</div>'}</div>
                                <div class="plan-progress"><div class="plan-progress-fill" style="width:${progress}%"></div></div>
                            </div>
                        `;
                    }).join('');

                    return `
                        <div class="plan-item">
                            <div class="plan-item-header">
                                <button class="goal-plan-toggle" onclick="app.toggleGoalPlan('${plan.id}')">
                                    <div class="plan-item-title">${this.escapeHtml(plan.title)}</div>
                                    <div class="plan-item-meta">
                                        <span>${this.getGoalPlanSectionLabel(plan.section)}</span>
                                        <span>任务 ${stats.doneCount}/${stats.total}</span>
                                        <span>完成次数 ${stats.completionCount}</span>
                                        <span>本周 ${planWeekCount}/${planWeekTarget}</span>
                                        <span>${this.getGoalPlanScheduleText(plan)}</span>
                                        <span>总进度 ${stats.progress}%</span>
                                        <span>${planExpanded ? '收起' : '展开'}</span>
                                    </div>
                                </button>
                                <div class="panel-actions">
                                    <button class="btn btn-success" onclick="app.completeGoalPlanOnce('${plan.id}')">完成一次</button>
                                    <button class="btn btn-secondary" onclick="app.addSubgoal('${plan.id}')">加任务</button>
                                    <button class="btn btn-secondary" onclick="app.editGoalPlan('${plan.id}')">编辑</button>
                                    <button class="btn btn-danger" onclick="app.deleteGoalPlan('${plan.id}')">删除</button>
                                </div>
                            </div>
                            <div class="plan-progress"><div class="plan-progress-fill" style="width:${stats.progress}%"></div></div>
                            <div class="subgoal-list ${planExpanded ? 'expanded' : ''}">${subgoals || '<div class="empty-chart">暂无任务</div>'}</div>
                        </div>
                    `;
                }).join('');
            }

            getTimerTargets() {
                this.normalizeGoalPlans();
                const taskTargets = this.tasks.map(task => ({ id: task.id, type: 'task', title: task.title }));
                const legacyRecurringTargets = this.recurringPlans.map(plan => ({ id: plan.id, type: 'plan', title: `recurring: ${plan.title}` }));
                const legacyGoalTargets = this.quantGoals.map(goal => ({ id: goal.id, type: 'goal', title: `goal: ${goal.title}` }));
                const planTargets = this.goalPlans.map(plan => ({ id: plan.id, type: 'goalPlan', title: `${this.getGoalPlanSectionLabel(plan.section)}: ${plan.title}` }));
                const subgoalTargets = this.goalPlans.flatMap(plan => (plan.subgoals || []).map(subgoal => ({
                    id: subgoal.id,
                    type: 'subgoal',
                    title: `${this.getGoalPlanSectionLabel(plan.section)}: ${plan.title} / ${subgoal.title}`
                })));
                return [...taskTargets, ...planTargets, ...subgoalTargets, ...legacyRecurringTargets, ...legacyGoalTargets];
            }

            getTimerTargetLabel(type, id) {
                const target = this.getTimerTargets().find(item => item.type === type && item.id === id);
                return target ? target.title : '未知任务';
            }

            restoreTimerRuntime() {
                if (this.activeTimer && this.activeTimer.status === 'running') {
                    this.timerInterval = setInterval(() => this.updateTimerDisplay(), 500);
                }
            }

            persistActiveTimer() {
                localStorage.setItem('todo_active_timer_v6', JSON.stringify(this.activeTimer));
                this.saveData();
            }

            startTimer() {
                const select = document.getElementById('timerTargetSelect');
                const selected = select?.value || '';
                if (!selected) {
                    alert('请先选择关联任务');
                    return;
                }
                const [targetType, targetId] = selected.split(':');
                const mode = document.getElementById('timerMode').value;
                const totalSeconds = Math.max(1, parseInt(document.getElementById('timerMinutes').value, 10) || 25) * 60;

                if (!this.activeTimer || this.activeTimer.status === 'idle') {
                    this.activeTimer = {
                        targetType,
                        targetId,
                        mode,
                        totalSeconds,
                        elapsedBeforeStart: 0,
                        startedAt: Date.now(),
                        status: 'running'
                    };
                } else if (this.activeTimer.status === 'paused') {
                    if ((this.activeTimer.targetType !== targetType || this.activeTimer.targetId !== targetId) && this.getTimerElapsedSeconds() > 0) {
                        if (confirm('当前计时已有时长，是否先保存当前片段并切换任务？')) {
                            this.finishTimer();
                        } else {
                            return;
                        }
                    }
                    this.activeTimer.targetType = targetType;
                    this.activeTimer.targetId = targetId;
                    this.activeTimer.mode = mode;
                    this.activeTimer.totalSeconds = totalSeconds;
                    this.activeTimer.startedAt = Date.now();
                    this.activeTimer.status = 'running';
                } else {
                    if (this.activeTimer.targetType !== targetType || this.activeTimer.targetId !== targetId) {
                        if (confirm('当前计时已有时长，是否先保存当前片段并切换任务？')) {
                            this.finishTimer();
                            this.activeTimer = {
                                targetType,
                                targetId,
                                mode,
                                totalSeconds,
                                elapsedBeforeStart: 0,
                                startedAt: Date.now(),
                                status: 'running'
                            };
                        } else {
                            return;
                        }
                    } else {
                        this.activeTimer.targetType = targetType;
                        this.activeTimer.targetId = targetId;
                    }
                }

                clearInterval(this.timerInterval);
                this.timerInterval = setInterval(() => this.updateTimerDisplay(), 500);
                this.persistActiveTimer();
                this.updateTimerDisplay();
            }

            getTimerElapsedSeconds() {
                if (!this.activeTimer) return 0;
                const runningDelta = this.activeTimer.status === 'running' ? Math.floor((Date.now() - this.activeTimer.startedAt) / 1000) : 0;
                return (this.activeTimer.elapsedBeforeStart || 0) + runningDelta;
            }

            pauseTimer() {
                if (!this.activeTimer || this.activeTimer.status !== 'running') return;
                this.activeTimer.elapsedBeforeStart = this.getTimerElapsedSeconds();
                this.activeTimer.status = 'paused';
                clearInterval(this.timerInterval);
                this.persistActiveTimer();
                this.updateTimerDisplay();
            }

            resetTimer() {
                clearInterval(this.timerInterval);
                this.activeTimer = null;
                this.persistActiveTimer();
                this.updateTimerDisplay();
            }

            finishTimer() {
                if (!this.activeTimer) return;
                const elapsed = this.getTimerElapsedSeconds();
                if (elapsed <= 0) {
                    this.resetTimer();
                    return;
                }
                this.timerRecords.push({
                    id: `timer_${Date.now()}`,
                    targetType: this.activeTimer.targetType,
                    targetId: this.activeTimer.targetId,
                    mode: this.activeTimer.mode,
                    startedAt: new Date((this.activeTimer.startedAt || Date.now()) - (this.activeTimer.elapsedBeforeStart || 0) * 1000).toISOString(),
                    endedAt: new Date().toISOString(),
                    durationSeconds: elapsed,
                    createdAt: new Date().toISOString()
                });
                this.resetTimer();
                this.saveData();
                this.renderStatsView();
            }

            updateTimerDisplay() {
                const display = document.getElementById('timerDisplay');
                if (!display) return;
                const elapsed = this.getTimerElapsedSeconds();
                let shown = elapsed;
                if (this.activeTimer?.mode === 'countdown') {
                    shown = Math.max((this.activeTimer.totalSeconds || 0) - elapsed, 0);
                    if (shown === 0 && this.activeTimer.status === 'running') {
                        this.finishTimer();
                    }
                }
                display.textContent = this.formatDuration(shown);
            }

            formatDuration(seconds) {
                const s = Math.max(0, Math.floor(seconds || 0));
                const h = String(Math.floor(s / 3600)).padStart(2, '0');
                const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
                const sec = String(s % 60).padStart(2, '0');
                return `${h}:${m}:${sec}`;
            }

            setStatsRange(range) {
                this.statsRange = range;
                document.querySelectorAll('.range-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.range === range));
                this.saveData();
                this.renderStatsView();
            }

            renderStatsView() {
                this.renderTimerTargets();
                this.updateTimerDisplay();
                this.renderReports();
                this.renderDiaryList();
                document.querySelectorAll('.range-tab').forEach(tab => tab.classList.toggle('active', tab.dataset.range === this.statsRange));
            }

            renderDiaryList() {
                const container = document.getElementById('diaryList');
                if (!container) return;

                const entries = [...this.diaryEntries]
                    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

                if (entries.length === 0) {
                    container.innerHTML = '<div class="empty-chart">暂无日记，在日历中点击日期即可记录。</div>';
                    return;
                }

                container.innerHTML = entries.map(entry => `
                    <div class="diary-item">
                        <div class="diary-item-header">
                            <span class="diary-item-date">${this.formatDisplayDate(entry.date)}</span>
                            <button class="btn btn-secondary" onclick="app.openDayTasksModal('${entry.date}')">打开</button>
                        </div>
                        <div class="diary-item-content">${this.escapeHtml(entry.content)}</div>
                    </div>
                `).join('');
            }

            renderTimerTargets() {
                const select = document.getElementById('timerTargetSelect');
                if (!select) return;
                const selected = this.activeTimer ? `${this.activeTimer.targetType}:${this.activeTimer.targetId}` : select.value;
                const targets = this.getTimerTargets();
                select.innerHTML = '<option value="">选择关联任务</option>' + targets.map(target => `<option value="${target.type}:${target.id}">${this.escapeHtml(target.title)}</option>`).join('');
                if (selected) select.value = selected;
                if (this.activeTimer) {
                    document.getElementById('timerMode').value = this.activeTimer.mode || 'countup';
                    document.getElementById('timerMinutes').value = Math.max(1, Math.round((this.activeTimer.totalSeconds || 1500) / 60));
                }
            }

            renderReports() {
                const { start, end } = this.getDateRange(this.statsRange);
                const completedTasks = this.tasks.filter(task => {
                    if (task.status !== 'done') return false;
                    const date = new Date(task.updatedAt || task.endDate || task.startDate);
                    return date >= start && date <= end;
                });
                const completedGoals = this.quantGoals.flatMap(goal => (goal.completionRecords || []).map(record => ({ goal, record }))).filter(item => {
                    const date = new Date(`${item.record.date}T12:00:00`);
                    return date >= start && date <= end;
                });
                const completedGoalPlans = (this.goalPlans || []).flatMap(plan => {
                    return (plan.completionRecords || []).map(record => ({ goal: plan, record }));
                }).filter(item => {
                    const date = new Date(`${item.record.date}T12:00:00`);
                    return date >= start && date <= end;
                });
                const allCompletedGoals = [...completedGoals, ...completedGoalPlans];
                const timerRecords = this.timerRecords.filter(record => {
                    const date = new Date(record.endedAt || record.createdAt);
                    return date >= start && date <= end;
                });
                const diaryCount = this.diaryEntries.filter(entry => {
                    const date = new Date(`${entry.date}T12:00:00`);
                    return date >= start && date <= end;
                }).length;

                document.getElementById('completionSummary').innerHTML = `
                    <div class="report-card"><div class="report-value">${completedTasks.length}</div><div class="report-label">完成待办</div></div>
                    <div class="report-card"><div class="report-value">${allCompletedGoals.length}</div><div class="report-label">目标完成</div></div>
                    <div class="report-card"><div class="report-value">${diaryCount}</div><div class="report-label">日记</div></div>
                    <div class="report-card"><div class="report-value">${this.formatDuration(timerRecords.reduce((sum, item) => sum + item.durationSeconds, 0))}</div><div class="report-label">累计计时</div></div>
                `;

                this.renderCompletionTrend(completedTasks, allCompletedGoals, start, end);
                this.renderDurationCharts(timerRecords, start, end);
            }

            renderCompletionTrend(tasks, goals, start, end) {
                const container = document.getElementById('completionTrend');
                const days = [];
                const cursor = new Date(start);
                while (cursor <= end) {
                    days.push(this.formatDateKey(cursor));
                    cursor.setDate(cursor.getDate() + 1);
                }
                const counts = days.map(dateStr => {
                    const taskCount = tasks.filter(task => this.formatDateKey(new Date(task.updatedAt || task.startDate)) === dateStr).length;
                    const goalCount = goals.filter(item => item.record.date === dateStr).length;
                    return { label: dateStr.slice(5), value: taskCount + goalCount };
                });
                this.renderBarRows(container, counts, '次');
            }

            renderDurationCharts(records, start, end) {
                const byTask = new Map();
                records.forEach(record => {
                    const label = this.getTimerTargetLabel(record.targetType, record.targetId);
                    byTask.set(label, (byTask.get(label) || 0) + record.durationSeconds);
                });
                this.renderBarRows(document.getElementById('durationByTask'), Array.from(byTask.entries()).map(([label, value]) => ({ label, value, display: this.formatDuration(value) })), '');

                const days = [];
                const cursor = new Date(start);
                while (cursor <= end) {
                    days.push(this.formatDateKey(cursor));
                    cursor.setDate(cursor.getDate() + 1);
                }
                const byDay = days.map(dateStr => {
                    const value = records.filter(record => this.formatDateKey(new Date(record.endedAt || record.createdAt)) === dateStr).reduce((sum, record) => sum + record.durationSeconds, 0);
                    return { label: dateStr.slice(5), value, display: this.formatDuration(value) };
                });
                this.renderBarRows(document.getElementById('durationByDay'), byDay, '');
            }

            renderBarRows(container, rows, unit = '') {
                if (!container) return;
                const max = Math.max(...rows.map(row => row.value), 0);
                if (!rows.length || max === 0) {
                    container.innerHTML = '<div class="empty-chart">暂无数据</div>';
                    return;
                }
                container.innerHTML = rows.map(row => {
                    const width = Math.max(4, Math.round((row.value / max) * 100));
                    const valueText = row.display || `${row.value}${unit}`;
                    return `
                        <div class="chart-row">
                            <span>${this.escapeHtml(row.label)}</span>
                            <div class="chart-track"><div class="chart-fill" style="width:${width}%"></div></div>
                            <span>${valueText}</span>
                        </div>
                    `;
                }).join('');
            }

            darkenColor(color, percent) {
                const num = parseInt(color.replace('#', ''), 16);
                const amt = Math.round(2.55 * percent);
                const R = Math.max((num >> 16) - amt, 0);
                const G = Math.max((num >> 8 & 0x00FF) - amt, 0);
                const B = Math.max((num & 0x0000FF) - amt, 0);
                return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
            }
            
            // ===== 购物清单功能 =====
            renderShoppingView() {
                this.renderBudget();
                this.renderShoppingStats();
                this.renderShoppingCategories();
                this.renderShoppingSubcategories();
                this.renderShoppingItems();
            }
            
            // 预算功能
            updateBudget(value) {
                this.shoppingBudget = parseFloat(value) || 0;
                this.saveData();
                this.renderBudget();
            }
            
            renderBudget() {
                const budgetInput = document.getElementById('budgetInput');
                if (budgetInput) {
                    budgetInput.value = this.shoppingBudget;
                }
                
                let totalSpent = 0;
                this.shoppingItems.forEach(item => {
                    if (item.completed && item.actualPrice) {
                        totalSpent += (item.actualPrice * (item.quantity || 1));
                    }
                });
                
                const remaining = this.shoppingBudget - totalSpent;
                const isOverBudget = this.shoppingBudget > 0 && remaining < 0;
                
                document.getElementById('budgetSpent').textContent = `已花: ¥${totalSpent.toFixed(2)}`;
                document.getElementById('budgetRemaining').textContent = `剩余: ¥${remaining.toFixed(2)}`;
                
                const statusEl = document.getElementById('budgetStatus');
                if (isOverBudget) {
                    statusEl.textContent = '⚠️ 超预算了!';
                    statusEl.className = 'budget-stat over-budget';
                } else if (this.shoppingBudget > 0) {
                    const percent = Math.round((totalSpent / this.shoppingBudget) * 100);
                    statusEl.textContent = `已用 ${Math.min(percent, 100)}%`;
                    statusEl.className = 'budget-stat';
                } else {
                    statusEl.textContent = '';
                }
            }
            
            // 统计功能
            renderShoppingStats() {
                const todoCount = this.shoppingItems.filter(item => !item.completed && item.status !== 'want' && item.status !== 'notwant').length;
                const doneCount = this.shoppingItems.filter(item => item.completed).length;
                const wantCount = this.shoppingItems.filter(item => item.status === 'want').length;
                const notwantCount = this.shoppingItems.filter(item => item.status === 'notwant').length;
                
                document.getElementById('shoppingTotal').textContent = todoCount;
                document.getElementById('shoppingDone').textContent = doneCount;
                document.getElementById('shoppingWant').textContent = wantCount;
                document.getElementById('shoppingNotWant').textContent = notwantCount;
            }
            
            // 分类筛选
            renderShoppingCategories() {
                const container = document.getElementById('shoppingCategories');
                let html = `<button class="shopping-category-btn ${this.selectedShoppingCategory === 'all' ? 'active' : ''}" onclick="app.filterShoppingCategory('all')">全部</button>`;
                
                this.shoppingCategories.forEach(cat => {
                    html += `<button class="shopping-category-btn ${this.selectedShoppingCategory === cat.id ? 'active' : ''}" onclick="app.filterShoppingCategory('${cat.id}')">${this.escapeHtml(cat.name)}</button>`;
                });
                
                container.innerHTML = html;
            }
            
            filterShoppingCategory(categoryId) {
                this.selectedShoppingCategory = categoryId;
                this.selectedShoppingSubcategory = 'all';
                this.renderShoppingCategories();
                this.renderShoppingSubcategories();
                this.renderShoppingItems();
            }
            
            // 二级分类筛选
            renderShoppingSubcategories() {
                const container = document.getElementById('shoppingSubcategories');
                
                if (this.selectedShoppingCategory === 'all') {
                    container.innerHTML = '';
                    return;
                }
                
                const currentCategory = this.shoppingCategories.find(c => c.id === this.selectedShoppingCategory);
                if (!currentCategory || !currentCategory.subcategories || currentCategory.subcategories.length === 0) {
                    container.innerHTML = '';
                    return;
                }
                
                let html = `<button class="subcategory-btn ${this.selectedShoppingSubcategory === 'all' ? 'active' : ''}" onclick="app.filterShoppingSubcategory('all')">全部</button>`;
                
                currentCategory.subcategories.forEach(subcat => {
                    html += `<button class="subcategory-btn ${this.selectedShoppingSubcategory === subcat ? 'active' : ''}" onclick="app.filterShoppingSubcategory('${this.escapeHtml(subcat)}')">${this.escapeHtml(subcat)}</button>`;
                });
                
                container.innerHTML = html;
            }
            
            filterShoppingSubcategory(subcategory) {
                this.selectedShoppingSubcategory = subcategory;
                this.renderShoppingSubcategories();
                this.renderShoppingItems();
            }
            
            // 状态筛选
            filterShoppingStatus(status) {
                this.selectedShoppingStatus = status;
                document.querySelectorAll('.status-filter-btn').forEach(btn => {
                    btn.classList.toggle('active', btn.dataset.status === status);
                });
                this.renderShoppingItems();
            }
            
            // 渲染商品列表
            renderShoppingItems() {
                const container = document.getElementById('shoppingItems');
                let filteredItems = this.shoppingItems;
                
                // 一级分类筛选
                if (this.selectedShoppingCategory !== 'all') {
                    filteredItems = filteredItems.filter(item => item.categoryId === this.selectedShoppingCategory);
                    // 二级分类筛选
                    if (this.selectedShoppingSubcategory !== 'all') {
                        filteredItems = filteredItems.filter(item => item.subcategory === this.selectedShoppingSubcategory);
                    }
                }
                
                // 状态筛选
                if (this.selectedShoppingStatus && this.selectedShoppingStatus !== 'all') {
                    if (this.selectedShoppingStatus === 'todo') {
                        filteredItems = filteredItems.filter(item => !item.completed && item.status === 'todo');
                    } else if (this.selectedShoppingStatus === 'want') {
                        filteredItems = filteredItems.filter(item => !item.completed && item.status === 'want');
                    } else if (this.selectedShoppingStatus === 'notwant') {
                        filteredItems = filteredItems.filter(item => !item.completed && item.status === 'notwant');
                    } else if (this.selectedShoppingStatus === 'bought') {
                        filteredItems = filteredItems.filter(item => item.completed);
                    }
                }
                
                if (filteredItems.length === 0) {
                    container.innerHTML = `
                        <div class="shopping-empty">
                            <div class="shopping-empty-icon">🛒</div>
                            <div class="shopping-empty-text">购物清单是空的</div>
                            <div class="shopping-empty-hint">点击右上角的"添加商品"开始添加</div>
                        </div>
                    `;
                    return;
                }
                
                let html = '';
                filteredItems.forEach(item => {
                    const completedClass = item.completed ? 'completed' : '';
                    const checkedClass = item.completed ? 'completed' : '';
                    const createdDate = new Date(item.createdAt).toLocaleDateString('zh-CN');
                    
                    const cat = this.shoppingCategories.find(c => c.id === item.categoryId);
                    const catName = cat ? cat.name : item.categoryId;
                    
                    html += `
                        <div class="shopping-item ${completedClass}" data-id="${item.id}">
                            <div class="shopping-checkbox ${checkedClass}" onclick="app.toggleShoppingItem('${item.id}')"></div>
                            <div class="shopping-item-info">
                                <div class="shopping-item-name">${this.escapeHtml(item.name)}</div>
                                <div class="shopping-item-meta">
                                    <span>分类: ${this.escapeHtml(catName)}${item.subcategory ? ` / ${this.escapeHtml(item.subcategory)}` : ''}</span>
                                    <span>添加于 ${createdDate}</span>
                                    ${item.expectedDate ? `<span>预期: ${item.expectedDate}</span>` : ''}
                                </div>
                            </div>
                            <div class="shopping-item-quantity">x${item.quantity || 1}</div>
                            <div class="shopping-item-price">
                                ${item.budgetPrice ? `<span class="item-budget">预算: ¥${item.budgetPrice}</span>` : ''}
                                ${item.actualPrice ? `<span class="item-actual">实付: ¥${item.actualPrice}</span>` : ''}
                            </div>
                            <div class="shopping-item-status">
                                ${item.status === 'todo' ? `<span class="status-badge todo" onclick="app.toggleTodo('${item.id}')">📅 待买</span>` : ''}
                                ${item.status === 'want' ? `<span class="status-badge want" onclick="app.toggleWant('${item.id}')">💫 种草</span>` : ''}
                                ${item.status === 'notwant' ? `<span class="status-badge notwant" onclick="app.toggleNotWant('${item.id}')">👎 拔草</span>` : ''}
                            </div>
                            <div class="shopping-item-actions">
                                <button class="shopping-action-btn want" onclick="app.toggleWant('${item.id}')" title="种草">💫</button>
                                <button class="shopping-action-btn notwant" onclick="app.toggleNotWant('${item.id}')" title="拔草">👎</button>
                                <button class="shopping-action-btn edit" onclick="app.editShoppingItem('${item.id}')" title="编辑">✏️</button>
                                <button class="shopping-action-btn delete" onclick="app.deleteShoppingItem('${item.id}')" title="删除">🗑️</button>
                            </div>
                        </div>
                    `;
                });
                
                container.innerHTML = html;
            }
            
            // 添加/编辑商品
            showAddShoppingItem() {
                this.editingShoppingItemId = null;
                const form = document.querySelector('.shopping-add-form') || this.createShoppingForm();
                form.classList.add('active');
                form.querySelector('input[name="name"]').value = '';
                form.querySelector('input[name="quantity"]').value = '1';
                form.querySelector('input[name="budgetPrice"]').value = '';
                form.querySelector('input[name="actualPrice"]').value = '';
                form.querySelector('input[name="expectedDate"]').value = '';
                form.querySelector('select[name="category"]').value = this.shoppingCategories[0]?.id || '';
                form.querySelector('select[name="subcategory"]').innerHTML = '';
                form.querySelector('input[name="name"]').focus();
            }
            
            createShoppingForm() {
                const form = document.createElement('div');
                form.className = 'shopping-add-form active';
                form.innerHTML = `
                    <div class="shopping-add-form-row">
                        <input type="text" name="name" placeholder="商品名称..." onkeydown="if(event.key==='Enter') app.saveShoppingItem()">
                        <input type="number" name="quantity" value="1" min="1" style="width: 80px;" placeholder="数量">
                    </div>
                    <div class="shopping-add-form-row">
                        <input type="number" name="budgetPrice" step="0.01" style="width: 45%;" placeholder="预算价格">
                        <input type="number" name="actualPrice" step="0.01" style="width: 45%;" placeholder="实际价格">
                    </div>
                    <div class="shopping-add-form-row">
                        <input type="date" name="expectedDate" style="width: 45%;" placeholder="预期购买时间">
                        <select name="category" onchange="app.updateSubcategorySelect(this)" style="width: 50%;">
                            ${this.shoppingCategories.map(cat => `<option value="${cat.id}">${this.escapeHtml(cat.name)}</option>`).join('')}
                        </select>
                    </div>
                    <div class="shopping-add-form-row">
                        <select name="subcategory">
                            <option value="">选择二级分类</option>
                        </select>
                    </div>
                    <div class="shopping-add-form-actions">
                        <button class="btn btn-primary" onclick="app.toggleWantForm()">💫 种草</button>
                        <button class="btn btn-secondary" onclick="app.toggleNotWantForm()">👎 拔草</button>
                        <button class="btn btn-secondary" onclick="app.hideAddShoppingForm()">取消</button>
                        <button class="btn btn-success" onclick="app.saveShoppingItem()">保存</button>
                    </div>
                `;
                document.getElementById('shoppingView').insertBefore(form, document.getElementById('shoppingBudget'));
                if (this.shoppingCategories.length > 0) {
                    this.updateSubcategorySelect(form.querySelector('select[name="category"]'));
                }
                return form;
            }
            
            updateSubcategorySelect(selectEl) {
                const form = selectEl.closest('.shopping-add-form');
                const subcatSelect = form.querySelector('select[name="subcategory"]');
                const selectedCat = this.shoppingCategories.find(c => c.id === selectEl.value);
                
                if (selectedCat && selectedCat.subcategories) {
                    subcatSelect.innerHTML = '<option value="">选择二级分类</option>' + 
                        selectedCat.subcategories.map(sc => `<option value="${this.escapeHtml(sc)}">${this.escapeHtml(sc)}</option>`).join('');
                } else {
                    subcatSelect.innerHTML = '<option value="">选择二级分类</option>';
                }
            }
            
            toggleWantForm() {
                const form = document.querySelector('.shopping-add-form');
                if (form) {
                    const nameInput = form.querySelector('input[name="name"]');
                    if (nameInput.value.trim()) {
                        const newItem = {
                            id: 'shop_' + Date.now(),
                            name: nameInput.value.trim(),
                            quantity: parseInt(form.querySelector('input[name="quantity"]').value) || 1,
                            categoryId: form.querySelector('select[name="category"]').value,
                            subcategory: form.querySelector('select[name="subcategory"]').value || '',
                            budgetPrice: parseFloat(form.querySelector('input[name="budgetPrice"]').value) || 0,
                            actualPrice: 0,
                            status: 'want',
                            completed: false,
                            createdAt: new Date().toISOString(),
                            expectedDate: form.querySelector('input[name="expectedDate"]').value || ''
                        };
                        this.shoppingItems.push(newItem);
                        this.saveData();
                        this.hideAddShoppingForm();
                        this.renderShoppingView();
                    } else {
                        nameInput.focus();
                    }
                }
            }
            
            toggleNotWantForm() {
                const form = document.querySelector('.shopping-add-form');
                if (form) {
                    const nameInput = form.querySelector('input[name="name"]');
                    if (nameInput.value.trim()) {
                        const newItem = {
                            id: 'shop_' + Date.now(),
                            name: nameInput.value.trim(),
                            quantity: parseInt(form.querySelector('input[name="quantity"]').value) || 1,
                            categoryId: form.querySelector('select[name="category"]').value,
                            subcategory: form.querySelector('select[name="subcategory"]').value || '',
                            budgetPrice: parseFloat(form.querySelector('input[name="budgetPrice"]').value) || 0,
                            actualPrice: 0,
                            status: 'notwant',
                            completed: false,
                            createdAt: new Date().toISOString(),
                            expectedDate: form.querySelector('input[name="expectedDate"]').value || ''
                        };
                        this.shoppingItems.push(newItem);
                        this.saveData();
                        this.hideAddShoppingForm();
                        this.renderShoppingView();
                    } else {
                        nameInput.focus();
                    }
                }
            }
            
            hideAddShoppingForm() {
                const form = document.querySelector('.shopping-add-form');
                if (form) {
                    form.classList.remove('active');
                }
                this.editingShoppingItemId = null;
            }
            
            saveShoppingItem() {
                const form = document.querySelector('.shopping-add-form');
                if (!form) return;
                
                const name = form.querySelector('input[name="name"]').value.trim();
                const quantity = parseInt(form.querySelector('input[name="quantity"]').value) || 1;
                const categoryId = form.querySelector('select[name="category"]').value;
                const subcategory = form.querySelector('select[name="subcategory"]').value || '';
                const budgetPrice = parseFloat(form.querySelector('input[name="budgetPrice"]').value) || 0;
                const actualPrice = parseFloat(form.querySelector('input[name="actualPrice"]').value) || 0;
                const expectedDate = form.querySelector('input[name="expectedDate"]').value || '';
                
                if (!name) {
                    alert('请输入商品名称');
                    return;
                }
                
                if (this.editingShoppingItemId) {
                    const item = this.shoppingItems.find(i => i.id === this.editingShoppingItemId);
                    if (item) {
                        item.name = name;
                        item.quantity = quantity;
                        item.categoryId = categoryId;
                        item.subcategory = subcategory;
                        item.budgetPrice = budgetPrice;
                        item.actualPrice = actualPrice;
                        item.expectedDate = expectedDate;
                        if (actualPrice > 0) {
                            item.completed = true;
                        }
                        
                        if (!item.completed) {
                            item.status = expectedDate ? 'todo' : 'want';
                        }
                    }
                } else {
                    const isCompleted = actualPrice > 0;
                    const newItem = {
                        id: 'shop_' + Date.now(),
                        name: name,
                        quantity: quantity,
                        categoryId: categoryId,
                        subcategory: subcategory,
                        budgetPrice: budgetPrice,
                        actualPrice: actualPrice,
                        expectedDate: expectedDate,
                        status: isCompleted ? '' : (expectedDate ? 'todo' : 'want'),
                        completed: isCompleted,
                        createdAt: new Date().toISOString()
                    };
                    this.shoppingItems.push(newItem);
                }
                
                this.saveData();
                this.hideAddShoppingForm();
                this.renderShoppingView();
            }
            
            // 商品操作
            toggleShoppingItem(id) {
                const item = this.shoppingItems.find(i => i.id === id);
                if (item) {
                    item.completed = !item.completed;
                    if (item.completed) {
                        item.status = '';
                    } else {
                        item.status = item.expectedDate ? 'todo' : 'want';
                    }
                    this.saveData();
                    this.renderShoppingView();
                }
            }
            
            toggleTodo(id) {
                const item = this.shoppingItems.find(i => i.id === id);
                if (item) {
                    if (item.status === 'todo') {
                        item.status = 'want';
                    } else {
                        item.status = 'todo';
                        item.completed = false;
                    }
                    this.saveData();
                    this.renderShoppingView();
                }
            }
            
            toggleWant(id) {
                const item = this.shoppingItems.find(i => i.id === id);
                if (item) {
                    if (item.status === 'want') {
                        item.status = '';
                    } else {
                        item.status = 'want';
                        item.completed = false;
                    }
                    this.saveData();
                    this.renderShoppingView();
                }
            }
            
            toggleNotWant(id) {
                const item = this.shoppingItems.find(i => i.id === id);
                if (item) {
                    if (item.status === 'notwant') {
                        item.status = '';
                    } else {
                        item.status = 'notwant';
                        item.completed = false;
                    }
                    this.saveData();
                    this.renderShoppingView();
                }
            }
            
            editShoppingItem(id) {
                const item = this.shoppingItems.find(i => i.id === id);
                if (!item) return;
                
                this.editingShoppingItemId = id;
                let form = document.querySelector('.shopping-add-form');
                if (!form) {
                    form = this.createShoppingForm();
                }
                
                form.classList.add('active');
                form.querySelector('input[name="name"]').value = item.name;
                form.querySelector('input[name="quantity"]').value = item.quantity || 1;
                form.querySelector('input[name="budgetPrice"]').value = item.budgetPrice || '';
                form.querySelector('input[name="actualPrice"]').value = item.actualPrice || '';
                form.querySelector('input[name="expectedDate"]').value = item.expectedDate || '';
                form.querySelector('select[name="category"]').value = item.categoryId;
                this.updateSubcategorySelect(form.querySelector('select[name="category"]'));
                if (item.subcategory) {
                    form.querySelector('select[name="subcategory"]').value = item.subcategory;
                }
                form.querySelector('input[name="name"]').focus();
            }
            
            deleteShoppingItem(id) {
                if (confirm('确定要删除这个商品吗？')) {
                    this.shoppingItems = this.shoppingItems.filter(i => i.id !== id);
                    this.saveData();
                    this.renderShoppingView();
                }
            }
            
            // 分类管理
            toggleShoppingCategoriesManager() {
                const modal = document.getElementById('shoppingCatModal');
                if (modal.style.display === 'flex') {
                    modal.style.display = 'none';
                } else {
                    modal.style.display = 'flex';
                    this.renderCategoriesManager();
                }
            }
            
            renderCategoriesManager() {
                const container = document.getElementById('shoppingCatModalBody');
                let html = '';
                
                this.shoppingCategories.forEach((cat, index) => {
                    html += `
                        <div class="category-editor">
                            <div class="category-editor-header">
                                <input type="text" value="${this.escapeHtml(cat.name)}" onchange="app.updateCategoryName(${index}, this.value)">
                                <button class="shopping-action-btn delete" onclick="app.deleteCategory(${index})" title="删除">🗑️</button>
                            </div>
                            <div class="subcategory-list">
                                ${cat.subcategories ? cat.subcategories.map((sub, subIndex) => `
                                    <div class="subcategory-item">
                                        <span>${this.escapeHtml(sub)}</span>
                                        <button class="shopping-action-btn delete" onclick="app.deleteSubcategory(${index}, ${subIndex})">×</button>
                                    </div>
                                `).join('') : ''}
                                <button class="btn btn-secondary add-subcategory-btn" onclick="app.addSubcategory(${index})">+ 添加二级分类</button>
                            </div>
                        </div>
                    `;
                });
                
                container.innerHTML = html;
            }
            
            updateCategoryName(index, name) {
                if (this.shoppingCategories[index]) {
                    this.shoppingCategories[index].name = name;
                    this.saveData();
                }
            }
            
            addShoppingCategory() {
                const name = prompt('请输入新分类名称:');
                if (name && name.trim()) {
                    this.shoppingCategories.push({
                        id: 'cat_' + Date.now(),
                        name: name.trim(),
                        subcategories: []
                    });
                    this.saveData();
                    this.renderCategoriesManager();
                    this.renderShoppingView();
                }
            }
            
            deleteCategory(index) {
                if (confirm('确定要删除这个分类吗？分类下的商品将保留但分类信息会丢失。')) {
                    this.shoppingCategories.splice(index, 1);
                    this.saveData();
                    this.renderCategoriesManager();
                    this.renderShoppingView();
                }
            }
            
            addSubcategory(catIndex) {
                const name = prompt('请输入二级分类名称:');
                if (name && name.trim() && this.shoppingCategories[catIndex]) {
                    if (!this.shoppingCategories[catIndex].subcategories) {
                        this.shoppingCategories[catIndex].subcategories = [];
                    }
                    this.shoppingCategories[catIndex].subcategories.push(name.trim());
                    this.saveData();
                    this.renderCategoriesManager();
                    this.renderShoppingView();
                }
            }
            
            deleteSubcategory(catIndex, subIndex) {
                if (this.shoppingCategories[catIndex] && this.shoppingCategories[catIndex].subcategories) {
                    this.shoppingCategories[catIndex].subcategories.splice(subIndex, 1);
                    this.saveData();
                    this.renderCategoriesManager();
                    this.renderShoppingView();
                }
            }
        }

        // 初始化应用
        const app = new TodoApp();
