/**
 * src/U7_utils/FieldMapper.ts
 * 全局字段映射配置表
 * * 作用：将代码中的英文业务字段名映射为 Excel 表中的唯一编码 (FID)。
 * 结构：FieldMapper[组件名][字段名] = FID
 * 数据源：唯一字段编码管理表.xlsx
 */

export const FieldMapper = {
  // ==================== P_0 (Login) ====================
  P_0: {
    phoneNumber: 'FID_P0_001',
    verificationCode: 'FID_P0_002',
    isSendingCode: 'FID_P0_003',
    isLoggingIn: 'FID_P0_004',
    phoneError: 'FID_P0_005',
    loginError: 'FID_P0_006',
    isSendCodeDisabled: 'FID_P0_007',
    isLoginDisabled: 'FID_P0_008',
    pageStyle: 'FID_P0_009',
    codeSent: 'FID_P0_010', // 验证码是否已发送
  },
  P_0_C_1: {
    src: 'FID_P0_C1_001',
    placeholderImage: 'FID_P0_C1_002',
    hasError: 'FID_P0_C1_003',
  },
  P_0_C_2: {
    phoneNumber: 'FID_P0_C2_001',
    errorMessage: 'FID_P0_C2_002',
    sendingCode: 'FID_P0_C2_003',
    countdown: 'FID_P0_C2_004', // 倒计时秒数
  },
  P_0_C_3: {
    modelValue: 'FID_P0_C3_001',
    placeholder: 'FID_P0_C3_002',
    isError: 'FID_P0_C3_003',
  },
  P_0_C_4: {
    disabled: 'FID_P0_C4_001',
    loading: 'FID_P0_C4_002',
    countdown: 'FID_P0_C4_003',
    isCountingDown: 'FID_P0_C4_004',
  },
  P_0_C_5: {
    code: 'FID_P0_C5_001',
    errorMessage: 'FID_P0_C5_002',
    loginLoading: 'FID_P0_C5_003',
    codeInputDisabled: 'FID_P0_C5_004', // 验证码输入框是否禁用
  },
  P_0_C_6: {
    modelValue: 'FID_P0_C6_001',
    placeholder: 'FID_P0_C6_002',
  },
  P_0_C_7: {
    disabled: 'FID_P0_C7_001',
    loading: 'FID_P0_C7_002',
  },
  P_0_C_8: {
    visible: 'FID_P0_C8_001',
    message: 'FID_P0_C8_002',
  },
  P_0_C_9: {
    visible: 'FID_P0_C9_001',
    message: 'FID_P0_C9_002',
  },
  P_0_C_10: {
    disabled: 'FID_P0_C10_001',
    isLoading: 'FID_P0_C10_002',
  },
  P_0_C_11: {
    disabled: 'FID_P0_C11_001',
    isLoading: 'FID_P0_C11_002',
  },
  P_0_C_14: {
    text: 'FID_P0_C14_001',
    handleClick: 'FID_P0_C14_002',
  },

  // ==================== P_1 (Home) ====================
  P_1: {
    isMenuOpen: 'FID_P1_001',
    activeCarouselCharacter: 'FID_P1_002',
    isChatSidebarVisible: 'FID_P1_003',
    hasNewMessages: 'FID_P1_004',
    shareDataForPopup: 'FID_P1_005',
  },
  P_1_C_1: {
    direction: 'FID_P1_C1_001',
    showHint: 'FID_P1_C1_002',
  },
  P_1_C_2: {
    isOpen: 'FID_P1_C2_001',
    iconSrc: 'FID_P1_C2_002',
  },
  P_1_C_3: {
    visible: 'FID_P1_C3_001',
  },
  P_1_C_4: {
    showHint: 'FID_P1_C4_001',
  },
  P_1_C_5: {
    disabled: 'FID_P1_C5_001',
    imageUrl: 'FID_P1_C5_002',
  },
  P_1_C_8: {
    username: 'FID_P1_C8_001',
    vipIconSrc: 'FID_P1_C8_002',
  },
  P_1_C_9: {
    src: 'FID_P1_C9_001',
    imageUrl: 'FID_P1_C9_002',
  },
  P_1_C_11: {
    name: 'FID_P1_C11_001',
  },
  P_1_C_12: {
    visible: 'FID_P1_C12_001',
  },
  P_1_C_13: {
    showHint: 'FID_P1_C13_001',
  },

  //后续补充
  P_1_C_17: {
    disabled: 'FID_P1_C17_001',
    onClick: 'FID_P1_C17_002',
  },
  P_1_C_19: {
    disabled: 'FID_P1_C19_001',
    badgeCount: 'FID_P1_C19_002',
    onClick: 'FID_P1_C19_003',
  },


  P_1_C_21: {
    textContent: 'FID_P1_C21_001',
  },
  P_1_C_23: {
    unlocked: 'FID_P1_C23_001',
    uiState: 'FID_P1_C23_002',
  },
  P_1_C_24: {
    visible: 'FID_P1_C24_001',
  },
  P_1_C_25: {
    carouselItems: 'FID_P1_C25_001',
    activeIndex: 'FID_P1_C25_002',
  },
  P_1_C_26: {
    visible: 'FID_P1_C26_001',
  },
  P_1_C_27: {
    characters: 'FID_P1_C27_001',
  },
  P_1_C_28: {
    characterData: 'FID_P1_C28_001',
  },
  P_1_C_31: {
    level: 'FID_P1_C31_001',
  },
  P_1_C_32: {
    disabled: 'FID_P1_C32_001',
  },

  // ==================== P_2 (Loading) ====================
  P_2: {
    targetLoadPackId: 'FID_P2_001',
    targetLoadChapterTitle: 'FID_P2_002',
    backgroundImageUrl: 'FID_P2_003',
    loadingProgress: 'FID_P2_004',
    currentDisplayTitle: 'FID_P2_005',
    hasLoadError: 'FID_P2_006',
    displayLoadingText: 'FID_P2_007',
  },
  P_2_C_1: {
    src: 'FID_P2_C1_001',
    isLoading: 'FID_P2_C1_002',
    hasError: 'FID_P2_C1_003',
    P_2_E_1_style: 'FID_P2_C1_004',
  },
  P_2_C_2: {
    percentage: 'FID_P2_C2_001',
    progress: 'FID_P2_C2_002',
    containerStyle: 'FID_P2_C2_003',
    progressStyle: 'FID_P2_C2_004',
  },
  P_2_C_3: {
    title: 'FID_P2_C3_001',
    error: 'FID_P2_C3_002',
    currentTitle: 'FID_P2_C3_003',
    hasLoadError: 'FID_P2_C3_004',
    titleStyle: 'FID_P2_C3_005',
  },

  // ==================== P_3 (Story/Script) ====================
  P_3: {
    isPageFading: 'FID_P3_001',
    currentLineId: 'FID_P3_002',
    pageStyle: 'FID_P3_003',
  },
  P_3_C_1: {
    disabled: 'FID_P3_C1_001',
    interactionStyle: 'FID_P3_C1_002',
  },
  P_3_C_3: {
    visible: 'FID_P3_C3_001',
  },
  P_3_C_4: {
    dialogue: 'FID_P3_C4_001',
  },
  P_3_C_5: {
    src: 'FID_P3_C5_001',
  },
  P_3_C_8: {
    dialogue: 'FID_P3_C8_001',
  },
  P_3_C_9: {
    imageRef: 'FID_P3_C9_001',
  },
  P_3_C_12: {
    text: 'FID_P3_C12_001',
  },
  P_3_C_13: {
    dialogue: 'FID_P3_C13_001',
  },
  P_3_C_17: {
    mode: 'FID_P3_C17_001',
  },
  P_3_C_18: {
    chapterName: 'FID_P3_C18_001',
    progress: 'FID_P3_C18_002',
  },
  P_3_C_21: {
    options: 'FID_P3_C21_001',
  },
  P_3_C_23: {
    text: 'FID_P3_C23_001',
    textEl: 'FID_P3_C23_002',
  },
  P_3_C_25: {
    src: 'FID_P3_C25_001',
    images: 'FID_P3_C25_002',
  },
  P_3_C_26: {
    jumpsTo: 'FID_P3_C26_001',
  },
  P_3_C_30: {
    validOptions: 'FID_P3_C30_001',
  },
  P_3_C_33: {
    visible: 'FID_P3_C33_001',
    selectedChapterId: 'FID_P3_C33_002',
  },
  P_3_C_34: {
    displayChapters: 'FID_P3_C34_001',
  },
  P_3_C_37: {
    isVisible: 'FID_P3_C37_001',
  },
  P_3_C_38: {
    questionData: 'FID_P3_C38_001',
  },
  P_3_C_43: {
    queue: 'FID_P3_C43_001',
  },
  P_3_C_44: {
    rewardAmount: 'FID_P3_C44_001',
    feedbackValue: 'FID_P3_C44_002',
  },
  P_3_C_45: {
    totalScore: 'FID_P3_C45_001',
    currentFeedback: 'FID_P3_C45_002',
  },
  P_3_C_46: {
    text: 'FID_P3_C46_001',
  },
  P_3_C_47: {
    optionData: 'FID_P3_C47_001',
  },

  // ==================== P_4 (Script Select) ====================
  P_4: {
    scriptTitle: 'FID_P4_001',
    characterSets: 'FID_P4_002',
    currentIndex: 'FID_P4_003',
    currentActTitle: 'FID_P4_004',
    isLoading: 'FID_P4_005',
  },
  P_4_C_1: {
    title: 'FID_P4_C1_001',
  },
  P_4_C_2: {
    characterSets: 'FID_P4_C2_001',
    currentIndex: 'FID_P4_C2_002',
    activeCharacterSet: 'FID_P4_C2_003',
  },
  P_4_C_3: {
    src: 'FID_P4_C3_001',
    isLoading: 'FID_P4_C3_002',
    hasError: 'FID_P4_C3_003',
  },
  P_4_C_4: {
    src: 'FID_P4_C4_001',
  },
  P_4_C_5: {
    src: 'FID_P4_C5_001',
  },
  P_4_C_6: {
    src: 'FID_P4_C6_001',
  },
  P_4_C_7: {
    src: 'FID_P4_C7_001',
  },
  P_4_C_8: {
    src: 'FID_P4_C8_001',
  },
  P_4_C_9: {
    src: 'FID_P4_C9_001',
  },
  P_4_C_10: {
    src: 'FID_P4_C10_001',
  },
  P_4_C_11: {
    title: 'FID_P4_C11_001',
  },
  P_4_C_12: {
    disabled: 'FID_P4_C12_001',
    selectionData: 'FID_P4_C12_002',
  },
  P_4_C_13: {
    active: 'FID_P4_C13_001',
  },
  P_4_C_14: {
    disabled: 'FID_P4_C14_001',
  },
  P_4_C_15: {
    disabled: 'FID_P4_C15_001',
  },

  // ==================== P_5 (Script Start) ====================
  P_5: {
    scriptTitle: 'FID_P5_001',
    selectedActTitle: 'FID_P5_002',
    currentBranchId: 'FID_P5_003',
    elementStyles: 'FID_P5_004',
  },
  P_5_C_1: {
    title: 'FID_P5_C1_001',
    textStyle: 'FID_P5_C1_002',
  },
  P_5_C_2: {
    title: 'FID_P5_C2_001',
    componentStyle: 'FID_P5_C2_002',
  },
  P_5_C_3: {
    label: 'FID_P5_C3_001',
    isHovered: 'FID_P5_C3_002',
  },
  P_5_C_5: {
    label: 'FID_P5_C5_001',
  },
  P_5_C_6: {
    branchId: 'FID_P5_C6_001',
  },
  P_5_C_7: {
    src: 'FID_P5_C7_001',
    isLoaded: 'FID_P5_C7_002',
  },

  // ==================== P_6 (Chat) ====================
  P_6: {
    uiMode: 'FID_P6_001',
    characterData: 'FID_P6_002',
    chatMessages: 'FID_P6_003',
    bgImage: 'FID_P6_004',
  },
  P_6_C_1: {
    charInfo: 'FID_P6_C1_001',
  },
  P_6_C_2: {
    name: 'FID_P6_C2_001',
  },
  P_6_C_3: {
    level: 'FID_P6_C3_001',
  },
  P_6_C_4: {
    affinity: 'FID_P6_C4_001',
  },
  P_6_C_5: {
    percent: 'FID_P6_C5_001',
  },
  P_6_C_7: {
    deltaValue: 'FID_P6_C7_001',
    showAnim: 'FID_P6_C7_002',
  },
  P_6_C_12: {
    messageList: 'FID_P6_C12_001',
  },
  P_6_C_13: {
    content: 'FID_P6_C13_001',
  },
  P_6_C_14: {
    content: 'FID_P6_C14_001',
  },
  P_6_C_18: {
    isSending: 'FID_P6_C18_001',
    inputText: 'FID_P6_C18_002',
  },
  P_6_C_20: {
    disabled: 'FID_P6_C20_001',
  },
  P_6_C_28: {
    visible: 'FID_P6_C28_001',
    options: 'FID_P6_C28_002',
  },
  P_6_C_32: {
    visible: 'FID_P6_C32_001',
    giftList: 'FID_P6_C32_002',
    selectedGiftId: 'FID_P6_C32_003',
  },
  P_6_C_46: {
    src: 'FID_P6_C46_001',
  },

  // ==================== P_7 (Story List) ====================
  P_7: {
    activeFilter: 'FID_P7_001',
    activeCategory: 'FID_P7_002',
    categories: 'FID_P7_003',
    stories: 'FID_P7_004',
    isLoading: 'FID_P7_005',
  },
  P_7_C_1: {
    containerHeight: 'FID_P7_C1_001',
    thumbHeight: 'FID_P7_C1_002',
    thumbTop: 'FID_P7_C1_003',
  },
  P_7_C_2: {
    items: 'FID_P7_C2_001',
    activeId: 'FID_P7_C2_002',
    componentStyle: 'FID_P7_C2_003',
  },
  P_7_C_3: {
    active: 'FID_P7_C3_001',
    disabled: 'FID_P7_C3_002',
  },
  P_7_C_4: {
    active: 'FID_P7_C4_001',
  },
  P_7_C_5: {
    active: 'FID_P7_C5_001',
  },
  P_7_C_6: {
    topItems: 'FID_P7_C6_001',
    gridItems: 'FID_P7_C6_002',
    gridStyle: 'FID_P7_C6_003',
  },
  P_7_C_7: {
    items: 'FID_P7_C7_001',
    activeIndex: 'FID_P7_C7_002',
  },
  P_7_C_8: {
    src: 'FID_P7_C8_001',
    isPreviewVisible: 'FID_P7_C8_002',
  },
  P_7_C_9: {
    title: 'FID_P7_C9_001',
  },
  P_7_C_10: {
    checked: 'FID_P7_C10_001',
  },
  P_7_C_13: {
    checked: 'FID_P7_C13_001',
  },
  P_7_C_16: {
    cardData: 'FID_P7_C16_001',
    width: 'FID_P7_C16_002',
    height: 'FID_P7_C16_003',
  },
  P_7_C_17: {
    imageUrl: 'FID_P7_C17_001',
  },
  P_7_C_18: {
    title: 'FID_P7_C18_001',
  },

  // ==================== P_8 (Character List) ====================
  P_8: {
    allCharacters: 'FID_P8_001',
    selectedCharacterId: 'FID_P8_002',
    isLoading: 'FID_P8_003',
    unlockedCharacters: 'FID_P8_004',
    lockedCharacters: 'FID_P8_005',
    selectedCharacterData: 'FID_P8_006',
    pageStyle: 'FID_P8_007',
  },
  P_8_C_1: {
    characterData: 'FID_P8_C1_001',
    loading: 'FID_P8_C1_002',
    componentStyle: 'FID_P8_C1_003',
  },
  P_8_C_2: {
    imageUrl: 'FID_P8_C2_001',
    defaultImage: 'FID_P8_C2_002',
  },
  P_8_C_3: {
    name: 'FID_P8_C3_001',
  },
  P_8_C_4: {
    affinityLevel: 'FID_P8_C4_001',
    numericAffinityLevel: 'FID_P8_C4_002',
  },
  P_8_C_5: {
    biography: 'FID_P8_C5_001',
  },
  P_8_C_6: {
    quantity: 'FID_P8_C6_001',
  },
  P_8_C_7: {
    affinityValue: 'FID_P8_C7_001',
  },
  P_8_C_8: {
    count: 'FID_P8_C8_001',
  },
  P_8_C_9: {
    value: 'FID_P8_C9_001',
  },
  P_8_C_10: {
    disabled: 'FID_P8_C10_001',
    textContent: 'FID_P8_C10_002',
    handleClick: 'FID_P8_C10_003',
  },
  P_8_C_11: {
    characters: 'FID_P8_C11_001',
    selectedCharacterId: 'FID_P8_C11_002',
  },
  P_8_C_12: {
    unlockedCharacters: 'FID_P8_C12_001',
  },
  P_8_C_13: {
    characterData: 'FID_P8_C13_001',
    isSelected: 'FID_P8_C13_002',
  },
  P_8_C_14: {
    lockedCharacters: 'FID_P8_C14_001',
  },
  P_8_C_15: {
    characterData: 'FID_P8_C15_001',
  },

  // ==================== P_9 (Collection) ====================
  P_9: {
    activeFilter: 'FID_P9_001',
    collectionItems: 'FID_P9_002',
    isLoading: 'FID_P9_003',
    pageStyle: 'FID_P9_004',
  },
  P_9_C_1: {
    active: 'FID_P9_C1_001',
    label: 'FID_P9_C1_002',
  },
  P_9_C_2: {
    active: 'FID_P9_C2_001',
  },
  P_9_C_3: {
    active: 'FID_P9_C3_001',
  },
  P_9_C_4: {
    items: 'FID_P9_C4_001',
    loading: 'FID_P9_C4_002',
    filterType: 'FID_P9_C4_003',
    containerStyle: 'FID_P9_C4_004',
  },
  P_9_C_5: {
    itemData: 'FID_P9_C5_001',
    filterType: 'FID_P9_C5_002',
    cardStyle: 'FID_P9_C5_003',
  },
  P_9_C_6: {
    imageUrl: 'FID_P9_C6_001',
    isLoading: 'FID_P9_C6_002',
    hasError: 'FID_P9_C6_003',
  },
  P_9_C_7: {
    name: 'FID_P9_C7_001',
  },
  P_9_C_8: {
    imageUrl: 'FID_P9_C8_001',
  },
  P_9_C_9: {
    name: 'FID_P9_C9_001',
  },
  P_9_C_10: {
    src: 'FID_P9_C10_001',
  },
  P_9_C_11: {
    name: 'FID_P9_C11_001',
  },

  // ==================== P_10 (Collection List) ====================
  P_10: {
    pageContext: 'FID_P10_001',
    characterName: 'FID_P10_002',
    activeRarityFilter: 'FID_P10_003',
    collectionItems: 'FID_P10_004',
    isLoading: 'FID_P10_005',
    titleComponent: 'FID_P10_006',
  },
  P_10_C_1: {
    characterName: 'FID_P10_C1_001',
  },
  P_10_C_2: {
    characterName: 'FID_P10_C2_001',
  },
  P_10_C_3: {
    characterName: 'FID_P10_C3_001',
  },
  P_10_C_4: {
    active: 'FID_P10_C4_001',
    textContent: 'FID_P10_C4_002',
  },
  P_10_C_5: {
    active: 'FID_P10_C5_001',
    textContent: 'FID_P10_C5_002',
  },
  P_10_C_6: {
    active: 'FID_P10_C6_001',
    textContent: 'FID_P10_C6_002',
  },
  P_10_C_7: {
    active: 'FID_P10_C7_001',
    textContent: 'FID_P10_C7_002',
  },
  P_10_C_8: {
    active: 'FID_P10_C8_001',
    textContent: 'FID_P10_C8_002',
  },
  P_10_C_9: {
    items: 'FID_P10_C9_001',
    contextType: 'FID_P10_C9_002',
    loading: 'FID_P10_C9_003',
    containerStyle: 'FID_P10_C9_004',
  },
  P_10_C_10: {
    itemData: 'FID_P10_C10_001',
    contextType: 'FID_P10_C10_002',
    contentComponents: 'FID_P10_C10_003',
    shadow: 'FID_P10_C10_004',
  },
  P_10_C_11: {
    src: 'FID_P10_C11_001',
  },
  P_10_C_12: {
    rarity: 'FID_P10_C12_001',
    tagContent: 'FID_P10_C12_002',
  },
  P_10_C_13: {
    src: 'FID_P10_C13_001',
  },
  P_10_C_14: {
    name: 'FID_P10_C14_001',
  },
  P_10_C_15: {
    src: 'FID_P10_C15_001',
  },
  P_10_C_16: {
    rarity: 'FID_P10_C16_001',
    tagContent: 'FID_P10_C16_002',
  },

  // ==================== P_11 (Collection Detail) ====================
  P_11: {
    collectible: 'FID_P11_001',
    interactionItems: 'FID_P11_002',
    shareStoreState: 'FID_P11_003',
    pageStyle: 'FID_P11_004',
  },
  P_11_C_1: {
    items: 'FID_P11_C1_001',
    barVisible: 'FID_P11_C1_002',
  },
  P_11_C_2: {
    itemData: 'FID_P11_C2_001',
    componentStyle: 'FID_P11_C2_002',
  },
  P_11_C_3: {
    collectibleData: 'FID_P11_C3_001',
    isStatic: 'FID_P11_C3_002',
    isAnimated: 'FID_P11_C3_003',
  },
  P_11_C_4: {
    src: 'FID_P11_C4_001',
  },
  P_11_C_5: {
    src: 'FID_P11_C5_001',
    isVideo: 'FID_P11_C5_002',
  },
  P_11_C_6: {
    src: 'FID_P11_C6_001',
  },
  P_11_C_7: {
    imageUrl: 'FID_P11_C7_001',
    isVisible: 'FID_P11_C7_002',
  },
  P_11_C_8: {
    label: 'FID_P11_C8_001',
  },
  P_11_C_9: {
    level: 'FID_P11_C9_001',
    displayValue: 'FID_P11_C9_002',
  },
  P_11_C_10: {
    text: 'FID_P11_C10_001',
    lineClamp: 'FID_P11_C10_002',
  },
  P_11_C_11: {
    name: 'FID_P11_C11_001',
  },
  P_11_C_12: {
    disabled: 'FID_P11_C12_001',
    handleClick: 'FID_P11_C12_002',
  },

  // ==================== P_12 (User Profile) ====================
  P_12: {
    userInfo: 'FID_P12_001',
    allAvatars: 'FID_P12_002',
    isEditingUsername: 'FID_P12_003',
    editableUsername: 'FID_P12_004',
    isLoading: 'FID_P12_005',
    pageStyle: 'FID_P12_006',
  },
  P_12_C_1: {
    src: 'FID_P12_C1_001',
    finalSrc: 'FID_P12_C1_002',
    hasLoadError: 'FID_P12_C1_003',
  },
  P_12_C_2: {
    value: 'FID_P12_C2_001',
    isEditing: 'FID_P12_C2_002',
    placeholderText: 'FID_P12_C2_003',
  },
  P_12_C_3: {
    iconSrc: 'FID_P12_C3_001',
  },
  P_12_C_4: {
    iconSrc: 'FID_P12_C4_001',
  },
  P_12_C_5: {
    avatarData: 'FID_P12_C5_001',
    systemAvatars: 'FID_P12_C5_002',
    rewardAvatars: 'FID_P12_C5_003',
    storeAvatars: 'FID_P12_C5_004',
    containerStyle: 'FID_P12_C5_005',
  },
  P_12_C_6: {
    title: 'FID_P12_C6_001',
    items: 'FID_P12_C6_002',
  },
  P_12_C_7: {
    title: 'FID_P12_C7_001',
    items: 'FID_P12_C7_002',
  },
  P_12_C_8: {
    title: 'FID_P12_C8_001',
    items: 'FID_P12_C8_002',
  },
  P_12_C_9: {
    itemData: 'FID_P12_C9_001',
  },
  P_12_C_10: {
    itemData: 'FID_P12_C10_001',
    rewardAvatarStyle: 'FID_P12_C10_002',
    placeholderImage: 'FID_P12_C10_003',
  },
  P_12_C_11: {
    itemData: 'FID_P12_C11_001',
  },
  P_12_C_12: {
    priceData: 'FID_P12_C12_001',
    iconSrc: 'FID_P12_C12_002',
  },
  P_12_C_13: {
    value: 'FID_P12_C13_001',
  },

  // ==================== P_13 (Message List) ====================
  P_13: {
    messages: 'FID_P13_001',
    isLoading: 'FID_P13_002',
    error: 'FID_P13_003',
    pageStyle: 'FID_P13_004',
  },
  P_13_C_1: {
    messages: 'FID_P13_C1_001',
    isLoading: 'FID_P13_C1_002',
    componentStyle: 'FID_P13_C1_003',
  },
  P_13_C_2: {
    messageData: 'FID_P13_C2_001',
    handleClick: 'FID_P13_C2_002',
    componentStyle: 'FID_P13_C2_003',
  },
  P_13_C_3: {
    title: 'FID_P13_C3_001',
    isRead: 'FID_P13_C3_002',
    componentStyle: 'FID_P13_C3_003',
  },
  P_13_C_4: {
    date: 'FID_P13_C4_001',
    formattedDate: 'FID_P13_C4_002',
  },
  P_13_C_5: {
    iconPath: 'FID_P13_C5_001',
    messageType: 'FID_P13_C5_002',
  },
  P_13_C_6: {
    iconPath: 'FID_P13_C6_001',
    messageType: 'FID_P13_C6_002',
  },

  // ==================== P_14 (Message Detail) ====================
  P_14: {
    messageDetails: 'FID_P14_001',
    isLoading: 'FID_P14_002',
    error: 'FID_P14_003',
    pageStyle: 'FID_P14_004',
  },
  P_14_C_1: {
    messageDetails: 'FID_P14_C1_001',
    isLoading: 'FID_P14_C1_002',
    containerStyle: 'FID_P14_C1_003',
  },
  P_14_C_2: {
    title: 'FID_P14_C2_001',
  },
  P_14_C_3: {
    date: 'FID_P14_C3_001',
  },
  P_14_C_4: {
    type: 'FID_P14_C4_001',
    visible: 'FID_P14_C4_002',
  },
  P_14_C_5: {
    type: 'FID_P14_C5_001',
    visible: 'FID_P14_C5_002',
  },
  P_14_C_6: {
    content: 'FID_P14_C6_001',
  },
  P_14_C_7: {
    navigationLink: 'FID_P14_C7_001',
    isVisible: 'FID_P14_C7_002',
    handleClick: 'FID_P14_C7_003',
  },

  // ==================== P_15 (Transaction Records) ====================
  P_15: {
    records: 'FID_P15_001',
    isLoading: 'FID_P15_002',
    error: 'FID_P15_003',
    currentHelpOrderId: 'FID_P15_004',
    isOrderIssuesPopupVisible: 'FID_P15_005',
    pageStyle: 'FID_P15_006',
  },
  P_15_C_1: {
    records: 'FID_P15_C1_001',
    isLoading: 'FID_P15_C1_002',
    scrollbarStyle: 'FID_P15_C1_003',
  },
  P_15_C_2: {
    orderId: 'FID_P15_C2_001',
    textStyle: 'FID_P15_C2_002',
  },
  P_15_C_3: {
    amount: 'FID_P15_C3_001',
    formattedAmount: 'FID_P15_C3_002',
  },
  P_15_C_4: {
    unit: 'FID_P15_C4_001',
    iconSrc: 'FID_P15_C4_002',
    imageSource: 'FID_P15_C4_003',
  },
  P_15_C_5: {
    date: 'FID_P15_C5_001',
  },
  P_15_C_6: {
    orderId: 'FID_P15_C6_001',
    iconPath: 'FID_P15_C6_002',
    handleClick: 'FID_P15_C6_003',
  },

  // ==================== P_16 (Diamond Shop) ====================
  P_16: {
    packages: 'FID_P16_001',
    selectedPackageId: 'FID_P16_002',
    isLoading: 'FID_P16_003',
    error: 'FID_P16_004',
    pageStyle: 'FID_P16_005',
  },
  P_16_C_1: {
    packages: 'FID_P16_C1_001',
    selectedPackageId: 'FID_P16_C1_002',
    direction: 'FID_P16_C1_003',
    containerStyle: 'FID_P16_C1_004',
  },
  P_16_C_2: {
    packageData: 'FID_P16_C2_001',
    isSelected: 'FID_P16_C2_002',
    handleClick: 'FID_P16_C2_003',
  },
  P_16_C_3: {
    isSelected: 'FID_P16_C3_001',
    dynamicStyle: 'FID_P16_C3_002',
  },
  P_16_C_4: {
    isSelected: 'FID_P16_C4_001',
    iconSrc: 'FID_P16_C4_002',
  },
  P_16_C_5: {
    price: 'FID_P16_C5_001',
    isSelected: 'FID_P16_C5_002',
    textStyle: 'FID_P16_C5_003',
  },
  P_16_C_6: {
    amount: 'FID_P16_C6_001',
    isSelected: 'FID_P16_C6_002',
  },
  P_16_C_7: {
    isSelected: 'FID_P16_C7_001',
    iconSrc: 'FID_P16_C7_002',
  },
  P_16_C_8: {
    isSelected: 'FID_P16_C8_001',
    isVisible: 'FID_P16_C8_002',
    gifSrc: 'FID_P16_C8_003',
  },
  P_16_C_9: {
    src: 'FID_P16_C9_001',
  },
  P_16_C_10: {
    packageId: 'FID_P16_C10_001',
    loading: 'FID_P16_C10_002',
    handleClick: 'FID_P16_C10_003',
  },
  P_16_C_11: {
    label: 'FID_P16_C11_001',
    handleClick: 'FID_P16_C11_002',
  },

  // ==================== P_17 (VIP) ====================
  P_17: {
    goldMembership: 'FID_P17_001',
    silverMembership: 'FID_P17_002',
    selectedMembership: 'FID_P17_003',
    isBenefitsPopupVisible: 'FID_P17_004',
    pageStyle: 'FID_P17_005',
    pageBackgroundPath: 'FID_P17_006',
  },
  P_17_C_1: {
    membershipData: 'FID_P17_C1_001',
    isSelected: 'FID_P17_C1_002',
    crownIconSrc: 'FID_P17_C1_003',
  },
  P_17_C_2: {
    isSelected: 'FID_P17_C2_001',
    componentStyle: 'FID_P17_C2_002',
  },
  P_17_C_3: {
    price: 'FID_P17_C3_001',
  },
  P_17_C_4: {
    duration: 'FID_P17_C4_001',
  },
  P_17_C_5: {
    name: 'FID_P17_C5_001',
  },
  P_17_C_6: {
    description: 'FID_P17_C6_001',
  },
  P_17_C_7: {
    isSelected: 'FID_P17_C7_001',
    gifPath: 'FID_P17_C7_002',
  },
  P_17_C_8: {
    membershipData: 'FID_P17_C8_001',
    isSelected: 'FID_P17_C8_002',
  },
  P_17_C_9: {
    isSelected: 'FID_P17_C9_001',
  },
  P_17_C_10: {
    price: 'FID_P17_C10_001',
  },
  P_17_C_11: {
    duration: 'FID_P17_C11_001',
  },
  P_17_C_12: {
    name: 'FID_P17_C12_001',
  },
  P_17_C_13: {
    description: 'FID_P17_C13_001',
  },
  P_17_C_14: {
    disabled: 'FID_P17_C14_001',
    handleClick: 'FID_P17_C14_002',
  },
  P_17_C_15: {
    handleClick: 'FID_P17_C15_001',
    iconPath: 'FID_P17_C15_002',
  },
  P_17_C_16: {
    handleClick: 'FID_P17_C16_001',
  },
  P_17_C_17: {
    src: 'FID_P17_C17_001',
  },
  P_17_C_18: {
    visible: 'FID_P17_C18_001',
  },
  P_17_C_19: {
    handleClick: 'FID_P17_C19_001',
  },

  // ==================== P_18 (Order Issues Popup) ====================
  P_18_C_1: {
    value: 'FID_P18_C1_001',
    error: 'FID_P18_C1_002',
    inputStyle: 'FID_P18_C1_003',
    placeholder: 'FID_P18_C1_004',
  },
  P_18_C_2: {
    value: 'FID_P18_C2_001',
    error: 'FID_P18_C2_002',
    placeholder: 'FID_P18_C2_003',
  },
  P_18_C_3: {
    value: 'FID_P18_C3_001',
    error: 'FID_P18_C3_002',
    placeholder: 'FID_P18_C3_003',
  },
  P_18_C_4: {
    value: 'FID_P18_C4_001',
    error: 'FID_P18_C4_002',
    placeholder: 'FID_P18_C4_003',
  },
  P_18_C_5: {
    value: 'FID_P18_C5_001',
    placeholder: 'FID_P18_C5_002',
  },
  P_18_C_6: {
    message: 'FID_P18_C6_001',
    isVisible: 'FID_P18_C6_002',
  },
  P_18_C_7: {
    isLoading: 'FID_P18_C7_001',
    disabled: 'FID_P18_C7_002',
    buttonStyle: 'FID_P18_C7_003',
    handleClick: 'FID_P18_C7_004',
  },
  P_18_C_8: {
    iconPath: 'FID_P18_C8_001',
    handleClick: 'FID_P18_C8_002',
  },

  // ==================== P_19 (Share Popup) ====================
  P_19: {
    imageUrl: 'FID_P19_001',
    qrCodeUrl: 'FID_P19_002',
    shareUrl: 'FID_P19_003',
    rewardText: 'FID_P19_004',
  },
  P_19_C_1: {
    shareData: 'FID_P19_C1_001',
    logoPath: 'FID_P19_C1_002',
    cardBackgroundPath: 'FID_P19_C1_003',
  },
  P_19_C_2: {
    url: 'FID_P19_C2_001',
    qrCodeSrc: 'FID_P19_C2_002',
  },
  P_19_C_3: {
    src: 'FID_P19_C3_001',
    isLoading: 'FID_P19_C3_002',
  },
  P_19_C_4: {
    rewardText: 'FID_P19_C4_001',
  },
  P_19_C_5: {
    shareUrl: 'FID_P19_C5_001',
  },
  P_19_C_6: {
    visible: 'FID_P19_C6_001',
    iconPath: 'FID_P19_C6_002',
  },
  P_19_C_7: {
    shareUrl: 'FID_P19_C7_001',
    hasCopied: 'FID_P19_C7_002',
    iconPath: 'FID_P19_C7_003',
  },
  P_19_C_9: {
    shareUrl: 'FID_P19_C9_001',
    iconPath: 'FID_P19_C9_002',
  },
  P_19_C_10: {
    shareUrl: 'FID_P19_C10_001',
    iconPath: 'FID_P19_C10_002',
  },
  P_19_C_11: {
    shareUrl: 'FID_P19_C11_001',
    iconPath: 'FID_P19_C11_002',
  },

  // ==================== P_99 (Global/Nav/Popups) ====================
  P_99_C_1: {
    visible: 'FID_P99_C1_001',
    activeTab: 'FID_P99_C1_002',
  },
  P_99_C_2: {
    visible: 'FID_P99_C2_001',
    activeTab: 'FID_P99_C2_002',
  },
  P_99_C_3: {
    isSelected: 'FID_P99_C3_001',
  },
  P_99_C_4: {
    isSelected: 'FID_P99_C4_001',
  },
  P_99_C_5: {
    isSelected: 'FID_P99_C5_001',
  },
  P_99_C_6: {
    isSelected: 'FID_P99_C6_001',
  },
  P_99_C_7: {
    isSelected: 'FID_P99_C7_001',
  },
  P_99_C_8: {
    isSelected: 'FID_P99_C8_001',
  },
  P_99_C_9: {
    isSelected: 'FID_P99_C9_001',
  },
  P_99_C_10: {
    isSelected: 'FID_P99_C10_001',
  },
  P_99_C_11: {
    visible: 'FID_P99_C11_001',
    title: 'FID_P99_C11_002',
    imageUrl: 'FID_P99_C11_003',
    description: 'FID_P99_C11_004',
  },
  P_99_C_12: {
    text: 'FID_P99_C12_001',
  },
  P_99_C_16: {
    visible: 'FID_P99_C16_001',
    title: 'FID_P99_C16_002',
    buttonText: 'FID_P99_C16_003',
    imageUrl: 'FID_P99_C16_004',
  },
  P_99_C_17: {
    text: 'FID_P99_C17_001',
  },
  P_99_C_20: {
    visible: 'FID_P99_C20_001',
    title: 'FID_P99_C20_002',
    buttonText: 'FID_P99_C20_003',
    imageUrl: 'FID_P99_C20_004',
  },
  P_99_C_24: {
    visible: 'FID_P99_C24_001',
  },
  P_99_C_25: {
    text: 'FID_P99_C25_001',
  },
  P_99_C_26: {
    text: 'FID_P99_C26_001',
  },
  P_99_C_27: {
    containerStyle: 'FID_P99_C27_001',
  },
  P_99_C_28: {
    modelValue: 'FID_P99_C28_001',
  },
  P_99_C_29: {
    disabled: 'FID_P99_C29_001',
  },
  P_99_C_30: {
    diamondCount: 'FID_P99_C30_001',
    energyCount: 'FID_P99_C30_002',
    showHomeButton: 'FID_P99_C30_003',
  },
  P_99_C_31: {
    count: 'FID_P99_C31_001',
  },
  P_99_C_32: {
    count: 'FID_P99_C32_001',
  },
  P_99_C_33: {
    buttonImagePath: 'FID_P99_C33_001',
  },
  P_99_C_34: {
    visible: 'FID_P99_C34_001',
    rewardData: 'FID_P99_C34_002',
  },
  P_99_C_35: {
    title: 'FID_P99_C35_001',
  },
  P_99_C_36: {
    subtitle: 'FID_P99_C36_001',
  },
  P_99_C_37: {
    level: 'FID_P99_C37_001',
  },
  P_99_C_38: {
    description: 'FID_P99_C38_001',
  },
  P_99_C_39: {
    text: 'FID_P99_C39_001',
  },
  P_99_C_40: {
    src: 'FID_P99_C40_001',
  },
  P_99_C_41: {
    src: 'FID_P99_C41_001',
  },
  P_99_C_42: {
    visible: 'FID_P99_C42_001',
    description: 'FID_P99_C42_002',
    imageUrl: 'FID_P99_C42_003',
  },
  P_99_C_43: {
    imageUrl: 'FID_P99_C43_001',
  },
  P_99_C_44: {
    description: 'FID_P99_C44_001',
  },
  P_99_C_45: {
    text: 'FID_P99_C45_001',
  },
  P_99_C_46: {
    disabled: 'FID_P99_C46_001',
  },
  // ==================== P_21 ====================
  P_21: {
    pageStyle: 'FID_P21_001',
    shakeStyle: 'FID_P21_002',
    isPlaying: 'FID_P21_003',
    currentScore: 'FID_P21_004',
    combo: 'FID_P21_005',
    audioPath: 'FID_P21_006',
    beatmap: 'FID_P21_007',
  },
  P_21_C_1: {
    imagePath: 'FID_P21_C1_001',
    isBlurActive: 'FID_P21_C1_002',
    vfxStyle: 'FID_P21_C1_003',
  },
  P_21_C_10: {
    id: 'FID_P21_C10_001',
    noteState: 'FID_P21_C10_002',
    noteStyle: 'FID_P21_C10_003',
  },
  P_21_C_11: {
    progress: 'FID_P21_C11_001',
  },
  P_21_C_12: {
    progress: 'FID_P21_C12_001',
  },
  P_21_C_13: {
    musicName: 'FID_P21_C13_001',
  },
  P_21_C_14: {
    volume: 'FID_P21_C14_001',
    rootStyle: 'FID_P21_C14_002',
  },
  P_21_C_15: {
    successCount: 'FID_P21_C15_001',
  },
  P_21_C_16: {
    strokeColor: 'FID_P21_C16_001',
    glowStyle: 'FID_P21_C16_002',
    dispScale: 'FID_P21_C16_003',
  },
  P_21_C_17: {
    displayScore: 'FID_P21_C17_001',
    lastMultiplier: 'FID_P21_C17_002',
    floatAddVisible: 'FID_P21_C17_003',
  },
  P_21_C_18: {
    zIndex: 'FID_P21_C18_001',
    canvasRef: 'FID_P21_C18_002',
  },
  P_21_C_19: {
    active: 'FID_P21_C19_001',
    durationMs: 'FID_P21_C19_002',
    intensityPx: 'FID_P21_C19_003',
    cycles: 'FID_P21_C19_004',
  },
  P_21_C_2: {
    imagePath: 'FID_P21_C2_001',
  },
  P_21_C_21: {
    visible: 'FID_P21_C21_001',
    finalScore: 'FID_P21_C21_002',
  },
  P_21_C_22: {
    fullscreenTarget: 'FID_P21_C22_001',
    enterText: 'FID_P21_C22_002',
    exitText: 'FID_P21_C22_003',
    isFs: 'FID_P21_C22_004',
    lastClickTs: 'FID_P21_C22_005',
  },
  P_21_C_23: {
    progress: 'FID_P21_C23_001',
    currentLabel: 'FID_P21_C23_002',
    initial: 'FID_P21_C23_003',
    showLabel: 'FID_P21_C23_004',
    stageIdx: 'FID_P21_C23_005',
    topPop: 'FID_P21_C23_006',
    bottomPop: 'FID_P21_C23_007',
    pendingAdvance: 'FID_P21_C23_008',
  },
  P_21_C_4: {
    result: 'FID_P21_C4_001',
  },
  P_21_C_5: {
    spots: 'FID_P21_C5_001',
    isRevealed: 'FID_P21_C5_002',
    pulsing: 'FID_P21_C5_003',
  },
  P_21_C_6: {
    showFire: 'FID_P21_C6_001',
    prevProgress: 'FID_P21_C6_002',
    fillCount: 'FID_P21_C6_003',
  },
  P_21_C_7: {
    isActive: 'FID_P21_C7_001',
  },
};

/**
 * 辅助函数：将业务数据对象转换为 FID 键名的对象
 * * @param data 原始业务数据对象 { phoneNumber: "..." }
 * @param mapping 映射规则，例如 FieldMapper.P_0
 * @returns 使用 FID 作为键的新对象 { "FID_P0_001": "..." }
 */
export function mapToFid<T extends Record<string, any>>(data: T, mapping: Record<string, string>): Record<string, any> {
  const result: Record<string, any> = {};
  for (const key in data) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      if (mapping[key]) {
        result[mapping[key]] = data[key];
      } else {
        // 如果没有定义映射，是否保留原字段取决于业务需求
        // 这里默认保留原字段，方便调试或混合使用
        result[key] = data[key];
      }
    }
  }
  return result;
}

export function mapFromFid<T extends Record<string, any>>(data: T, mapping: Record<string, string>): Record<string, any> {
  const reverse: Record<string, string> = {};
  for (const k in mapping) {
    if (!Object.prototype.hasOwnProperty.call(mapping, k)) continue;
    const fid = mapping[k];
    if (fid) reverse[fid] = k;
  }

  const result: Record<string, any> = {};
  for (const key in data) {
    if (!Object.prototype.hasOwnProperty.call(data, key)) continue;
    const businessKey = reverse[key];
    if (businessKey) {
      result[businessKey] = (data as any)[key];
    } else {
      result[key] = (data as any)[key];
    }
  }
  return result;
}
