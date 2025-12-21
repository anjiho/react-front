export const setItemWithExpireTime = (keyName: string, keyValue: string, tts: number) => {
    const obj = {
        value: keyValue,
        expire: Date.now() + tts
    };

    const objStr = JSON.stringify(obj);
     
    localStorage.setItem(keyName, objStr);
}

export const getItemWithExpireTime = (keyName: string) => {
    const objStr = localStorage.getItem(keyName);

    if (!objStr) return null;

    const obj = JSON.parse(objStr);

    if (Date.now() > obj.expire) {
        localStorage.removeItem(keyName);
        return null;
    }
    return objStr;
}

// 숫자만 남기고 콤마 적용
export const handleMileageChange = (e: any, setFunc: Function) => {
    const rawValue = e.target.value.replace(/,/g, ""); // 콤마 제거
    if (!/^\d*$/.test(rawValue)) return; // 숫자만 입력
    setFunc(rawValue);
}

    // 숫자 → 콤마 문자열 변환함수
export const formatWithComma = (num: string, setFunc: Function) => {
    if (!num) return "";
    setFunc(num);
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
};

export const enumToOptions = (enumObj: any) =>
    Object.entries(enumObj).map(([key, value]) => ({
        label: key,
        value,
  }));

  export const getLocalStorageValueByKey = (storageName: string, key: any) => {
    if (!storageName) {
        return null;
    }

    const storageObj = localStorage.getItem(storageName);

    if (!storageObj) {
        return null;
    }

    const parseStorageObj = JSON.parse(storageObj ? storageObj : "");
    if (parseStorageObj) {
        if (!key) {
            return parseStorageObj.value; 
        } else {
            return parseStorageObj.value[key];
        }
    }
  };