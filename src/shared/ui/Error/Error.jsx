import './Error.css'

export default function Error(props) {
    const { error } = props;

    return (
        <div className="error_wrapp">
            <div className="error">
                <h3>Произошла ошибка</h3>
                <p>{error}</p>
            </div>
        </div>
    );
};