/**
 * 单词打卡控制类
 * 用于管理单词的记忆和默写过程
 */
class WordMemoryController {
  /**
   * 构造函数
   * @param {Array} wordList - 单词列表
   */
  constructor(wordList) {
    // 初始化时清除本地缓存
    this.clearLocalStorage();

    // 保存单词列表
    this.wordList = wordList || [];

    // 已记忆的单词ID列表
    this.memorizedWordIds = [];

    // 已默写的单词ID列表
    this.writtenWordIds = [];

    // 保存初始状态到本地存储
    this.saveToLocalStorage();
  }

  /**
   * 清除本地缓存
   */
  clearLocalStorage() {
    uni.removeStorageSync("wordList");
    uni.removeStorageSync("memorizedWordIds");
    uni.removeStorageSync("writtenWordIds");
  }

  /**
   * 保存当前状态到本地存储
   */
  saveToLocalStorage() {
    uni.setStorageSync("wordList", JSON.stringify(this.wordList));
    uni.setStorageSync(
      "memorizedWordIds",
      JSON.stringify(this.memorizedWordIds)
    );
    uni.setStorageSync("writtenWordIds", JSON.stringify(this.writtenWordIds));
  }

  /**
   * 从本地存储加载状态
   */
  loadFromLocalStorage() {
    const wordList = uni.getStorageSync("wordList");
    const memorizedWordIds = uni.getStorageSync("memorizedWordIds");
    const writtenWordIds = uni.getStorageSync("writtenWordIds");

    if (wordList) {
      this.wordList = JSON.parse(wordList);
    }

    if (memorizedWordIds) {
      this.memorizedWordIds = JSON.parse(memorizedWordIds);
    }

    if (writtenWordIds) {
      this.writtenWordIds = JSON.parse(writtenWordIds);
    }
  }
  /**
   * 获取单词总数
   * @return {Number} - 单词总数
   */
  getTotalCount() {
    return this.wordList.length || 0;
  }

  /**
   * 获取当前学习进度
   * @return {Object} - 包含当前位置和总数的对象
   */
  getCurrentProgress() {
    // 根据已记忆和已默写的单词计算当前位置
    const memorizedCount = this.memorizedWordIds.length;
    const writtenCount = this.writtenWordIds.length;

    // 当前位置是已记忆和已默写的总和
    const currentPosition = memorizedCount + writtenCount;

    return {
      current: currentPosition,
      total: this.getTotalCount(),
      percent: this.getTotalCount()
        ? Math.floor((currentPosition / this.getTotalCount()) * 100)
        : 0,
    };
  }
  /**
   * 获取一个随机数
   * @param {Number} max - 最大值
   * @returns {Number} - 0到max之间的随机整数
   */
  getRandomInt(max) {
    return Math.floor(Math.random() * max);
  }

  /**
   * 获取下一个用于记忆的单词
   * @returns {Object|null} - 返回一个随机单词对象，如果所有单词都已记忆则返回null
   */
  getNextMemoryWord() {
    // 找出未记忆的单词
    const unmemorizedWords = this.wordList.filter(
      (word) => !this.memorizedWordIds.includes(word.wordId)
    );

    // 如果所有单词都已记忆，返回null
    if (unmemorizedWords.length === 0) {
      return null;
    }

    // 随机选择一个未记忆的单词
    const randomIndex = this.getRandomInt(unmemorizedWords.length);
    const selectedWord = unmemorizedWords[randomIndex];

    // 将该单词标记为已记忆
    this.memorizedWordIds.push(selectedWord.wordId);

    // 保存到本地存储
    this.saveToLocalStorage();

    return selectedWord;
  }

  /**
   * 生成待填空的单词
   * @param {String} word - 完整单词
   * @returns {String} - 带有空格的单词字符串
   */
  generateWordWithBlanks(word) {
    if (!word || word.length <= 2) {
      return word;
    }

    // 将单词转为字符数组
    const chars = word.split("");

    // 确定要挖空的字符数量，至少1个，最多为单词长度的一半
    let blankCount = Math.max(1, Math.floor(word.length / 3));
    blankCount = blankCount > 6 ? 6 : blankCount;

    // 已选择的位置
    const selectedPositions = new Set();

    // 随机选择位置进行挖空
    for (let i = 0; i < blankCount; i++) {
      let position;
      do {
        position = this.getRandomInt(word.length);
      } while (selectedPositions.has(position));

      selectedPositions.add(position);
      chars[position] = "_";
    }

    return chars.join("");
  }

  /**
   * 获取下一个用于默写的单词
   * @returns {Object|null} - 返回一个随机单词对象，如果没有可默写的单词则返回null
   */
  getNextWritingWord() {
    // 找出已记忆但未默写的单词
    const availableWords = this.wordList.filter(
      (word) =>
        this.memorizedWordIds.includes(word.wordId) &&
        !this.writtenWordIds.includes(word.wordId)
    );

    // 如果没有可默写的单词，返回null
    if (availableWords.length === 0) {
      return null;
    }

    // 随机选择一个未默写的单词
    const randomIndex = this.getRandomInt(availableWords.length);
    const selectedWord = availableWords[randomIndex];

    // 将该单词标记为已默写
    this.writtenWordIds.push(selectedWord.wordId);

    // 生成带有空格的单词
    selectedWord.wordEmpty = this.generateWordWithBlanks(selectedWord.word);

    // 保存到本地存储
    this.saveToLocalStorage();

    return selectedWord;
  }

  /**
   * 获取下一个单词，可能是记忆或默写
   * @returns {Object} - 返回单词对象和类型
   */
  getNextWord() {
    // 检查是否所有单词都已经记忆和默写完成
    if (
      this.memorizedWordIds.length === this.wordList.length &&
      this.writtenWordIds.length === this.wordList.length
    ) {
      return {
        type: "completed", // 完成所有单词
      };
    }
    // 可以进行记忆的条件：还有未记忆的单词
    const canMemorize = this.memorizedWordIds.length < this.wordList.length;

    // 可以进行默写的条件：有已记忆但未默写的单词
    const availableForWriting =
      this.wordList.filter(
        (word) =>
          this.memorizedWordIds.includes(word.wordId) &&
          !this.writtenWordIds.includes(word.wordId)
      ).length > 0;
    // 确定下一步操作：记忆或默写
    if (canMemorize && availableForWriting) {
      // 随机决定是记忆还是默写
      const shouldMemorize = Math.random() > 0.5;
      if (shouldMemorize) {
        const word = this.getNextMemoryWord();
        return {
          ...word,
          type: "memory", // 记忆模式
        };
      } else {
        const word = this.getNextWritingWord();
        return {
          ...word,
          type: "writing", // 默写模式
        };
      }
    } else if (canMemorize) {
      // 只能进行记忆
      const word = this.getNextMemoryWord();
      return {
        ...word,
        type: "memory", // 记忆模式
      };
    } else if (availableForWriting) {
      // 只能进行默写
      const word = this.getNextWritingWord();
      return {
        ...word,
        type: "writing", // 默写模式
      };
    }
    // 如果执行到这里，说明逻辑有问题，返回完成状态
    return {
      type: "completed", // 完成所有单词
    };
  }

  /**
   * 重置控制器状态
   * @param {Array} wordList - 可选的新单词列表
   */
  reset(wordList) {
    if (wordList) {
      this.wordList = wordList;
    }

    this.memorizedWordIds = [];
    this.writtenWordIds = [];
    this.saveToLocalStorage();
  }

  /**
   * 获取学习进度
   * @returns {Object} - 包含记忆和默写进度的对象
   */
  getProgress() {
    return {
      totalWords: this.wordList.length,
      memorizedWords: this.memorizedWordIds.length,
      writtenWords: this.writtenWordIds.length,
    };
  }
}

// 导出控制器
module.exports = WordMemoryController;
