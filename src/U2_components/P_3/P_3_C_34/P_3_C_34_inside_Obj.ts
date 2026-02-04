interface IChapter {
  id: string;
  title: string;
  // 其他可能的章节属性
}

export interface IProps {
  // displayChapters 是一个可能包含5个章节的对象
  displayChapters: {
    current?: IChapter;
    prev1?: IChapter;
    prev2?: IChapter;
    next1?: IChapter;
    next2?: IChapter;
  };
}