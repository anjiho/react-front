import { useSearchParams } from "react-router-dom";
import { setItemWithExpireTime } from "../../utils/commonUtils";

interface SnsLoginRedirectProps {
    memberIdx: number;
    isPass: string;
    snsType: string;
}

const SnsLoginRedirect = ({memberIdx, isPass, snsType} : SnsLoginRedirectProps) => {
    const [ searchParams ] = useSearchParams();
    memberIdx = searchParams.get('memberIdx') as unknown as number;
    isPass = searchParams.get('isPass') as unknown as string;
    snsType = searchParams.get('snsType') as unknown as string;

    if (memberIdx > 0 && isPass === "true") {
        const memberToken: any = {};
        memberToken.memberIdx = memberIdx;
        memberToken.isSnsLogin = "true";
        memberToken.snsType = snsType;
        
        setItemWithExpireTime("member-token", memberToken, 50000);
        
        if (window.opener) {
            window.opener.location.href = '/'; // 원하는 부모 창의 경로로 변경
        }
        window.close();
    } else {
        alert('SNS로그인 실패했습니다.');
        window.close();
        return;
    }
}

export default SnsLoginRedirect;